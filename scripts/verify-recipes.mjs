import {
  readFileSync,
  mkdtempSync,
  rmSync,
  mkdirSync,
  existsSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";
import { apply, hash } from "../src/core/install.ts";
import { trials } from "../src/review/recipes.ts";
import { request } from "../src/core/upstream.ts";

const cache = process.argv[2];
if (!cache) throw Error("Supply a temporary archive cache directory");
mkdirSync(cache, { recursive: true });
const root = mkdtempSync(join(tmpdir(), "atlas-trial-"));
let count = 0;
try {
  for (const [url, items] of Map.groupBy(trials, (t) => t.version.url)) {
    const digest = items[0].version.sha256;
    const path = join(cache, digest + ".zip");
    const bytes = existsSync(path)
      ? readFileSync(path)
      : (await request(url, 64 << 20)).bytes;
    assert.equal(hash(bytes), digest, url);
    if (!existsSync(path)) writeFileSync(path, bytes, { flag: "wx" });
    for (const { addon, pkg, version } of items) {
      const folder = join(root, pkg.id, pkg.kind + "s");
      mkdirSync(folder, { recursive: true });
      let manifest;
      const save = (m) => {
        manifest = m;
      };
      const next = { addon: addon.id, pkg, version, bytes };
      await apply(folder, pkg.origin, undefined, next, save);
      assert.equal(manifest.files.length, version.recipe.files.length);
      const files = manifest.files;
      const unrelated = join(
        folder,
        version.recipe.destination ?? "",
        "atlas-local-test.txt",
      );
      writeFileSync(unrelated, "untouched", { flag: "wx" });
      assert.deepEqual(
        files.map((f) => f.path).sort(),
        version.recipe.files
          .map((f) =>
            [version.recipe.destination, f.to].filter(Boolean).join("/"),
          )
          .sort(),
      );
      for (const f of files) {
        const dest = join(folder, f.path);
        assert.equal(hash(readFileSync(dest)), f.hash);
        if (f.config) writeFileSync(dest, "local");
      }
      await apply(folder, pkg.origin, manifest, next, save);
      await apply(folder, pkg.origin, manifest, undefined, save);
      for (const f of files) {
        const dest = join(folder, f.path);
        if (f.config) assert.equal(readFileSync(dest, "utf8"), "local");
        else assert.equal(existsSync(dest), false);
      }
      assert.equal(readFileSync(unrelated, "utf8"), "untouched");
      count++;
    }
    console.log(items.length, url);
  }
  console.log(count, "install, reinstall and uninstall trials passed");
} finally {
  rmSync(root, { recursive: true, force: true });
}
