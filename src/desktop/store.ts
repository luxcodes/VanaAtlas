import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
import { join } from "node:path";
import { mkdirSync } from "node:fs";
import yazl from "yazl";
import {
  kind,
  runtime,
  catalogSchema,
  server,
  listings,
  reference,
  needsNativeConfirmation,
  type Snapshot,
} from "../core/catalog.ts";
import { sample } from "../core/sample.ts";
import { apply, hash, adapters, type Manifest } from "../core/install.ts";
import { refresh, request, type Cache } from "../core/upstream.ts";
import type { Command, State, Setup, Profile } from "../core/client.ts";
import { z } from "zod";
type Row = {
  id: string;
  manifest: string;
  archive: Uint8Array;
  prior: string | null;
  backup: Uint8Array | null;
};
type Dialogs = {
  choose: () => Promise<string | undefined>;
  confirm: (detail: string) => Promise<boolean>;
};
async function example(id: string, v: Snapshot) {
  const zip = new yazl.ZipFile();
  const chunks: Buffer[] = [];
  zip.outputStream.on("data", (c) => chunks.push(c));
  zip.addBuffer(
    Buffer.from("VanaAtlas sample " + id + " " + v.version),
    "sample.txt",
  );
  zip.end();
  await new Promise((resolve) => zip.outputStream.on("end", resolve));
  return Buffer.concat(chunks);
}
export function openStore(base: string, dialogs: Dialogs, url?: string) {
  const db = new DatabaseSync(
    join(base, url ? "atlas.sqlite" : "samples.sqlite"),
  );
  db.exec(`CREATE TABLE IF NOT EXISTS settings(id TEXT PRIMARY KEY,data TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS installs(id TEXT PRIMARY KEY,manifest TEXT NOT NULL,archive BLOB NOT NULL,prior TEXT,backup BLOB)`);
  function get<T>(key: string, fallback: T): T {
    const row = db.prepare("SELECT data FROM settings WHERE id=?").get(key);
    return row ? JSON.parse(String(row.data)) : fallback;
  }
  function put(key: string, value: unknown) {
    db.prepare("INSERT OR REPLACE INTO settings VALUES(?,?)").run(
      key,
      JSON.stringify(value),
    );
  }
  const profiles = () => get<Profile[]>("profiles", []);
  const setups = () =>
    get<Setup[]>("setups", []).map((setup) => ({
      ...setup,
      server: server.parse(setup.server),
    }));
  let cache = get<Cache | undefined>("cache", undefined);
  if (cache?.url !== url) cache = undefined;
  if (cache) {
    const parsed = catalogSchema.safeParse(cache.catalog);
    cache = parsed.success ? { ...cache, catalog: parsed.data } : undefined;
  }
  let notice = url
    ? ""
    : "Desktop demo · Generated text files only. Locations are isolated under app data.";
  const demo = sample();
  function state(): State {
    const installs = db
      .prepare("SELECT id,manifest,prior FROM installs")
      .all()
      .map((row) => {
        const m: Manifest = JSON.parse(String(row.manifest));
        return {
          setup: String(row.id).split(":")[0],
          pkg: m.pkg,
          version: m.version,
          previous: row.prior
            ? JSON.parse(String(row.prior)).version
            : undefined,
        };
      });
    return {
      catalog: url
        ? (cache?.catalog ?? { schema: 1, revision: "offline", addons: [] })
        : demo,
      checked: cache?.checked ?? "",
      demo: !url,
      profiles: profiles(),
      setups: setups(),
      installs,
      notice,
    };
  }
  async function execute(c: Command) {
    if (c.action === "refresh") {
      if (url) {
        try {
          const next = await refresh(url, cache);
          put("cache", next);
          cache = next;
          notice = "";
        } catch {
          notice = cache
            ? "Refresh failed. Showing the last saved catalog."
            : "Catalog unavailable. Check your connection and try Refresh.";
        }
      }
    } else if (c.action === "setup") {
      const r = runtime.parse(c.runtime),
        s = server.parse(c.server),
        k = kind.parse(c.kind);
      const id = randomUUID();
      const chosen = url
        ? await dialogs.choose()
        : join(base, "demo", id, k + "s");
      if (!chosen) return state();
      if (!url) mkdirSync(chosen, { recursive: true });
      const folder = adapters[r].validate(chosen);
      if (!folder.toLowerCase().endsWith(k + "s"))
        throw Error("Select the " + k + "s directory");
      if (setups().some((x) => x.folder.toLowerCase() === folder.toLowerCase()))
        throw Error("Directory already registered");
      put("setups", [
        ...setups(),
        { id, runtime: r, server: s, kind: k, folder },
      ]);
    } else if (c.action === "profile") {
      if (!setups().some((x) => x.id === c.setup)) throw Error("Unknown setup");
      put("profiles", [
        ...profiles(),
        {
          id: randomUUID(),
          setup: c.setup,
          name: z.string().trim().min(1).max(64).parse(c.name),
          members: [],
        },
      ]);
    } else if (c.action === "toggle") {
      const ps = profiles(),
        p = ps.find((x) => x.id === c.profile);
      const setup = setups().find((x) => x.id === p?.setup);
      if (
        !p ||
        !setup ||
        !listings(state().catalog, setup.runtime, setup.server).some(
          (x) => x.p.id === c.pkg,
        )
      )
        throw Error("Invalid membership");
      p.members = p.members.includes(c.pkg)
        ? p.members.filter((x) => x !== c.pkg)
        : [...p.members, c.pkg];
      put("profiles", ps);
    } else {
      const setup = setups().find((x) => x.id === c.setup);
      if (!setup) throw Error("Unknown setup");
      const { runtime: r, folder } = setup;
      const row = listings(state().catalog, r, setup.server).find(
        (x) => x.p.id === c.pkg && x.p.kind === setup.kind,
      );
      if (!row) throw Error("Incompatible package");
      const id = setup.id + ":" + row.p.id;
      const old = db.prepare("SELECT * FROM installs WHERE id=?").get(id) as
        Row | undefined;
      const previous: Manifest | undefined = old && JSON.parse(old.manifest);
      if (c.action === "uninstall") {
        if (!previous) throw Error("No installation");
        await apply(folder, r, previous, undefined, () => {
          db.prepare("DELETE FROM installs WHERE id=?").run(id);
        });
      } else {
        const rollback = c.action === "rollback";
        if (!rollback && c.action !== "install")
          throw Error("Unknown operation");
        const v: Snapshot = rollback
          ? old?.prior && JSON.parse(old.prior).version
          : row.p.versions[z.number().int().nonnegative().parse(c.index)];
        if (!v) throw Error("Version unavailable");
        if (
          needsNativeConfirmation(row.p.kind, v) &&
          !(await dialogs.confirm(
            [
              row.a.name,
              reference(v),
              ...v.recipe.files
                .filter((f) => /\.dll$/i.test(f.to))
                .map((f) => f.to),
              ...(v.recipe.dependencies?.nativeLoads ?? []),
              url ? v.url : "Generated text fixture",
              folder,
            ].join("\n"),
          ))
        )
          return state();
        const bytes = rollback
          ? Buffer.from(old!.backup!)
          : url
            ? (await request(v.url, 64 << 20))!.bytes
            : await example(row.p.id, v);
        const version = !url && !rollback ? { ...v, sha256: hash(bytes) } : v;
        await apply(
          folder,
          r,
          previous,
          { addon: row.a.id, pkg: row.p, version, bytes },
          (m) => {
            db.prepare("INSERT OR REPLACE INTO installs VALUES(?,?,?,?,?)").run(
              id,
              JSON.stringify(m),
              bytes,
              old?.manifest ?? null,
              old?.archive ?? null,
            );
          },
        );
      }
    }
    return state();
  }
  let active = false;
  return {
    close: () => db.close(),
    async run(c: Command) {
      if (active) throw Error("Another operation is running");
      active = true;
      try {
        return await execute(c);
      } finally {
        active = false;
      }
    },
  };
}
