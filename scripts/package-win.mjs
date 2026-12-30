import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { cp, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";

if (process.platform !== "win32" || process.arch !== "x64")
  throw Error("Packaging requires Windows x64");
const require = createRequire(import.meta.url);
const electron = require("electron");
const target = "out/VanaAtlas";
const resources = join(target, "resources");
const app = join(resources, "app");
const { name, version, main } = JSON.parse(
  await readFile("package.json", "utf8"),
);
// Use the locked Electron distribution, including its licenses and locales.
await rm(target, { force: true, recursive: true });
await cp(dirname(electron), target, { recursive: true });
await rename(join(target, "electron.exe"), join(target, "VanaAtlas.exe"));
await rm(join(resources, "default_app.asar"), { force: true });
await mkdir(join(app, "dist"), { recursive: true });
await writeFile(
  join(app, "package.json"),
  JSON.stringify({ name, version, main, productName: "VanaAtlas" }),
);
for (const file of [
  "index.html",
  "main.cjs",
  "preload.cjs",
  "app.js",
  "app.css",
]) {
  await cp(join("dist", file), join(app, "dist", file));
}
