import test from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  symlinkSync,
  realpathSync,
  mkdirSync,
  rmSync,
  readFileSync,
  writeFileSync,
  existsSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import yazl from "yazl";
import { adapters, apply, hash, type Manifest } from "../src/core/install.ts";
import {
  catalogSchema,
  listings,
  safePath,
  runtimes,
  type Kind,
  type Runtime,
  type Package,
} from "../src/core/catalog.ts";
import { identity } from "../src/core/moderation.ts";
async function fixture(runtime: Runtime, kind: Kind, version = "1") {
  const zip = new yazl.ZipFile();
  const chunks: Buffer[] = [];
  zip.outputStream.on("data", (b) => chunks.push(b));
  zip.addBuffer(Buffer.from(version), "root/sub/file");
  zip.addBuffer(Buffer.from("default"), "root/settings");
  zip.end();
  await new Promise((resolve) => zip.outputStream.on("end", resolve));
  const bytes = Buffer.concat(chunks);
  const snapshot = {
    version,
    ref: { type: "release" as const, tag: version, releaseId: version },
    url:
      "https://github.com/example/demo/releases/download/" +
      version +
      "/demo.zip",
    sha256: hash(bytes),
    recipe: {
      root: "root",
      destination: kind === "addon" ? "Demo" : undefined,
      files: [
        { from: "sub/file", to: kind === "addon" ? "demo.lua" : "demo.dll" },
        { from: "settings", to: "settings.ini", config: true },
      ],
    },
  };
  const pkg: Package = {
    id: "demo",
    kind,
    origin: runtime,
    supports: [runtime],
    path: "sub",
    versions: [snapshot],
  };
  return { bytes, addon: "demo", pkg, version: snapshot };
}
for (const runtime of runtimes)
  for (const kind of ["addon", "plugin"] as const)
    test(runtime + " " + kind, async (t) => {
      const root = mkdtempSync(join(tmpdir(), "atlas-"));
      t.after(() => rmSync(root, { recursive: true, force: true }));
      const folder = join(root, kind + "s");
      mkdirSync(folder);
      const base = kind === "addon" ? join(folder, "Demo") : folder;
      const live = join(base, kind === "addon" ? "demo.lua" : "demo.dll"),
        config = join(base, "settings.ini");
      const first = await fixture(runtime, kind),
        second = await fixture(runtime, kind, "2");
      let m: Manifest | undefined;
      const save = (value?: Manifest) => {
        m = value;
      };
      await apply(folder, runtime, m, first, save);
      writeFileSync(config, "user");
      await assert.rejects(
        apply(folder, runtime, m, { ...second, bytes: first.bytes }, save),
        /SHA/,
      );
      await assert.rejects(
        apply(folder, runtime, m, second, () => {
          throw Error("database");
        }),
        /database/,
      );
      assert.equal(readFileSync(live, "utf8"), "1");
      await apply(folder, runtime, m, second, save);
      assert.equal(readFileSync(live, "utf8"), "2");
      await apply(folder, runtime, m, first, save);
      assert.equal(readFileSync(live, "utf8"), "1");
      writeFileSync(live, "edited");
      await assert.rejects(apply(folder, runtime, m, second, save), /modified/);
      writeFileSync(live, "1");
      await apply(folder, runtime, m, undefined, save);
      assert.equal(existsSync(live), false);
      assert.equal(readFileSync(config, "utf8"), "user");
    });
test("origin, compatibility and policy are independent", async () => {
  const packages = await Promise.all(
    runtimes.map(async (r, i) => ({
      ...(await fixture(r, "addon")).pkg,
      id: "p" + i,
      supports: [...new Set([r, "VanaCore"])],
    })),
  );
  const c = catalogSchema.parse({
    schema: 1,
    revision: "1",
    addons: [
      {
        id: "a",
        name: "A",
        summary: "",
        repo: "https://github.com/example/demo",
        author: "a",
        tags: [],
        packages,
        policies: [],
      },
    ],
  });
  assert.equal(listings(c, "VanaCore", "Phoenix XI").length, 3);
  assert.equal(listings(c, "Windower", "Retail").length, 1);
  assert.equal(listings(c, "Ashita v4", "Retail")[0].policy.status, "Unlisted");
});
test("reject ambiguous paths and normalize duplicate identities", () => {
  for (const path of [
    "../evil",
    "/x",
    "C:/x",
    "a\\b",
    "foo:stream",
    "CON.txt",
    "x./y",
    "a//b",
  ])
    assert.equal(safePath.safeParse(path).success, false);
  assert.equal(
    identity("https://github.com/X/Y.git", "./Path/"),
    identity("https://github.com/x/y", "path"),
  );
});

test("canonicalizes installation directories and rejects ancestor junctions", (t) => {
  const base = mkdtempSync(join(tmpdir(), "va-path-"));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const folder = join(base, "real", "addons");
  mkdirSync(folder, { recursive: true });
  const adapter = adapters.Windower;
  assert.equal(adapter.validate(folder + "/"), realpathSync.native(folder));
  symlinkSync(join(base, "real"), join(base, "alias"), "junction");
  assert.throws(
    () => adapter.validate(join(base, "alias", "addons")),
    /junctions/,
  );
});
