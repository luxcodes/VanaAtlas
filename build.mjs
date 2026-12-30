import { build } from "esbuild";
import { copyFile } from "node:fs/promises";
if (!process.argv.includes("--preview"))
  await build({
    entryPoints: ["src/desktop/main.ts", "src/desktop/preload.ts"],
    outdir: "dist",
    bundle: true,
    platform: "node",
    external: ["electron"],
    outExtension: { ".js": ".cjs" },
  });
await build({
  entryPoints: ["src/ui/app.tsx"],
  bundle: true,
  outdir: "dist",
  define: { "process.env.NODE_ENV": '"production"' },
});
await copyFile("src/ui/index.html", "dist/index.html");
