import { createHash } from "node:crypto";
import { crc32 } from "node:zlib";
import * as fs from "node:fs";
import { join, dirname, resolve, basename } from "node:path";
import { fromBufferPromise } from "yauzl";
import {
  safePath,
  type Package,
  type Runtime,
  type Snapshot,
  type Kind,
} from "./catalog.ts";
export const hash = (b: Buffer) => createHash("sha256").update(b).digest("hex");
export type FileRecord = { path: string; hash: string; config: boolean };
export type Manifest = {
  addon: string;
  pkg: string;
  runtime: Runtime;
  folder: string;
  kind: Kind;
  version: Snapshot;
  files: FileRecord[];
};
export interface Adapter {
  validate(folder: string): string;
  plan(
    pkg: Package,
    v: Snapshot,
  ): { source: string; path: string; config: boolean }[];
}
function windows(runtime: Runtime): Adapter {
  return {
    validate(folder) {
      // Windows can expand short names such as RUNNER~1 without following a link.
      // Check each ancestor directly before recording the canonical path.
      let current = resolve(folder);
      while (true) {
        const stat = fs.lstatSync(current);
        if (stat.isSymbolicLink() || !stat.isDirectory())
          throw Error("Choose a directory without links or junctions.");
        const parent = dirname(current);
        if (parent === current) break;
        current = parent;
      }
      const real = fs.realpathSync.native(resolve(folder));
      if (!/^(addons|plugins)$/i.test(basename(real)))
        throw Error("Choose an existing addons or plugins directory.");
      const probe = fs.mkdtempSync(join(real, ".atlas-"));
      fs.rmdirSync(probe);
      return real;
    },
    plan(pkg, v) {
      if (!pkg.supports.includes(runtime)) throw Error("Unsupported runtime");
      const { root, destination, files } = v.recipe;
      if (pkg.kind === "addon" && (!destination || destination.includes("/")))
        throw Error("Expected one addon folder");
      const { entryPoint, dependencies } = v.recipe;
      if (
        entryPoint &&
        (!files.some((f) => f.to === entryPoint && !f.config) ||
          !(pkg.kind === "plugin" ? /\.dll$/i : /\.lua$/i).test(entryPoint))
      )
        throw Error("Invalid package entry point");
      const declared = new Set(dependencies?.nativeFiles ?? []);
      if (
        [...declared].some(
          (path) =>
            !path.toLowerCase().endsWith(".dll") ||
            !files.some((f) => f.to === path && !f.config),
        )
      )
        throw Error("Invalid native dependency");
      const used = new Set<string>();
      return files.map((f) => {
        const path = safePath.parse(
          [destination, f.to].filter(Boolean).join("/"),
        );
        const source = safePath.parse([root, f.from].filter(Boolean).join("/"));
        if (used.has(path.toLowerCase())) throw Error("Duplicate destination");
        used.add(path.toLowerCase());
        if (
          pkg.kind === "addon" &&
          !(entryPoint && declared.has(f.to) && /\.dll$/i.test(f.from)) &&
          !/\.(lua|txt|xml|json|ini|png|jpg|dds|bmp|csv|dat|ttf|wav|tga|tbl|db)$/i.test(
            path,
          )
        )
          throw Error("Unsupported addon file");
        return { source, path, config: !!f.config };
      });
    },
  };
}
export const adapters = {
  Windower: windows("Windower"),
  "Ashita v4": windows("Ashita v4"),
  VanaCore: windows("VanaCore"),
};
async function unpack(
  bytes: Buffer,
  stage: string,
  plan: ReturnType<Adapter["plan"]>,
) {
  const zip = await fromBufferPromise(bytes, { strictFileNames: true });
  const seen = new Set<string>();
  const records: FileRecord[] = [];
  let size = 0;
  try {
    if (zip.entryCount > 10000) throw Error("Too many ZIP entries");
    for await (const entry of zip.eachEntry()) {
      const name = safePath.parse(entry.fileName.replace(/\/$/, ""));
      const mode = (entry.externalFileAttributes >>> 16) & 0xf000;
      if (
        (mode && mode !== 0x4000 && mode !== 0x8000) ||
        entry.isEncrypted() ||
        seen.has(name.toLowerCase())
      )
        throw Error("Unsafe ZIP entry");
      seen.add(name.toLowerCase());
      if ((size += entry.uncompressedSize) > 128 << 20)
        throw Error("ZIP too large");
      if (entry.fileName.endsWith("/")) continue;
      const matches = plan.filter((f) => f.source === name);
      if (!matches.length) continue;
      const chunks: Buffer[] = [];
      let n = 0;
      for await (const b of await zip.openReadStreamPromise(entry)) {
        if ((n += b.length) > entry.uncompressedSize)
          throw Error("Invalid ZIP size");
        chunks.push(b);
      }
      const data = Buffer.concat(chunks);
      if (crc32(data) !== entry.crc32) throw Error("ZIP checksum failed");
      for (const f of matches) {
        fs.writeFileSync(join(stage, "new" + records.length), data, {
          flag: "wx",
        });
        records.push({ path: f.path, hash: hash(data), config: f.config });
      }
    }
    if (records.length !== plan.length) throw Error("Missing recipe file");
    return records;
  } finally {
    zip.close();
  }
}
function inspect(folder: string, path: string) {
  let file = folder;
  for (const part of safePath.parse(path).split("/")) {
    file = join(file, part);
    const st = fs.lstatSync(file, { throwIfNoEntry: false });
    if (!st) return;
    if (st.isSymbolicLink() || (st.nlink > 1 && st.isFile()))
      throw Error("Linked path refused");
    if (file === join(folder, path)) {
      if (!st.isFile() || st.size > 128 << 20)
        throw Error("Unexpected destination");
      return hash(fs.readFileSync(file));
    }
    if (!st.isDirectory()) throw Error("Expected directory");
  }
}
export async function apply(
  folder: string,
  runtime: Runtime,
  previous: Manifest | undefined,
  next:
    | { addon: string; pkg: Package; version: Snapshot; bytes: Buffer }
    | undefined,
  save: (m?: Manifest) => void,
) {
  const adapter = adapters[runtime];
  folder = adapter.validate(folder);
  const kind = next?.pkg.kind ?? previous?.kind;
  if (
    !kind ||
    (!folder.toLowerCase().endsWith("/" + kind + "s") &&
      !folder.toLowerCase().endsWith("\\" + kind + "s"))
  )
    throw Error("Wrong package folder");
  if (
    previous &&
    (previous.folder !== folder ||
      previous.runtime !== runtime ||
      previous.kind !== kind ||
      (next && next.pkg.id !== previous.pkg))
  )
    throw Error("Setup mismatch");
  const stage = fs.mkdtempSync(join(folder, ".atlas-"));
  const undo: (() => void)[] = [];
  let recover = false;
  try {
    if (next && hash(next.bytes) !== next.version.sha256)
      throw Error("Archive SHA-256 mismatch");
    const files = next
      ? await unpack(next.bytes, stage, adapter.plan(next.pkg, next.version))
      : [];
    const old = previous?.files ?? [];
    const keep = new Set<string>();
    for (const f of old) {
      const actual = inspect(folder, f.path);
      if (!actual) continue;
      if (f.config || files.some((x) => x.path === f.path && x.config))
        keep.add(f.path);
      else if (actual !== f.hash)
        throw Error(
          "Locally modified file. Back it up and move it before continuing: " +
            f.path,
        );
    }
    for (const f of files) {
      if (inspect(folder, f.path) && !old.some((x) => x.path === f.path)) {
        if (f.config) keep.add(f.path);
        else throw Error("Unmanaged file already exists: " + f.path);
      }
    }
    for (const [i, f] of old.entries()) {
      if (keep.has(f.path) || !inspect(folder, f.path)) continue;
      const live = join(folder, f.path),
        backup = join(stage, "old" + i);
      fs.renameSync(live, backup);
      undo.push(() => fs.renameSync(backup, live));
    }
    for (const [i, f] of files.entries()) {
      if (keep.has(f.path)) continue;
      const live = join(folder, f.path);
      fs.mkdirSync(dirname(live), { recursive: true });
      fs.copyFileSync(join(stage, "new" + i), live, fs.constants.COPYFILE_EXCL);
      undo.push(() => fs.unlinkSync(live));
    }
    save(
      next
        ? {
            folder,
            kind,
            runtime,
            addon: next.addon,
            pkg: next.pkg.id,
            version: next.version,
            files: files.filter((f) => !keep.has(f.path)),
          }
        : undefined,
    );
  } catch (error) {
    for (const restore of undo.reverse())
      try {
        restore();
      } catch {
        recover = true;
      }
    if (recover)
      throw Error("Manual recovery required. Backups retained at " + stage);
    throw error;
  } finally {
    if (!recover)
      fs.rmSync(stage, { recursive: true, force: true, maxRetries: 3 });
  }
}
