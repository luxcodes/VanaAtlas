import { execFileSync } from "node:child_process";
import { mkdtempSync, copyFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
const profile = mkdtempSync(join(tmpdir(), "atlas-smoke-"));
try {
  execFileSync(
    resolve("out/VanaAtlas/VanaAtlas.exe"),
    ["--smoke-test", "--disable-gpu", "--user-data-dir=" + profile],
    {
      timeout: 60000,
      stdio: "inherit",
      env: { ...process.env, VANAATLAS_CATALOG_URL: "" },
    },
  );
  copyFileSync(join(profile, "catalog.png"), "out/catalog.png");
} finally {
  rmSync(profile, { force: true, recursive: true, maxRetries: 5 });
}
