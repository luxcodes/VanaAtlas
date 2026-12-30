import { catalogSchema } from "../core/catalog.ts";
import archives from "./archives.json" with { type: "json" };
export const trials = archives.flatMap((archive) =>
  archive.recipes.map((recipe) => {
    const { key, root, files, config, platform } = recipe;
    const origin = platform === "Ashita" ? "Ashita v4" : "Windower";
    const destination =
      ("destination" in recipe ? recipe.destination : undefined) ??
      root?.split("/").at(-1);
    if (!destination) throw Error("Missing trial destination: " + key);
    const id =
      platform.toLowerCase() +
      "-" +
      key.replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
    const snapshot = {
      version:
        archive.ref.tag ??
        ("version" in recipe ? recipe.version : undefined) ??
        archive.ref.sha?.slice(0, 12),
      ref: archive.ref,
      url: archive.url,
      sha256: archive.sha256,
      recipe: {
        root: root ?? undefined,
        destination,
        files: files.map((path) => ({
          from: path,
          to: path,
          config: (config as string[]).includes(path),
        })),
      },
    };
    const [addon] = catalogSchema.parse({
      schema: 1,
      revision: "trial",
      addons: [
        {
          id,
          name: destination,
          author: recipe.author ?? "Unknown",
          repo: "https://github.com/" + archive.repo,
          summary: "Archive layout trial",
          tags: [],
          policies: [],
          packages: [
            {
              id,
              kind: "addon",
              path: root ?? files[0],
              origin,
              supports: [origin],
              versions: [snapshot],
            },
          ],
        },
      ],
    }).addons;
    const pkg = addon.packages[0];
    return { key, platform, addon, pkg, version: pkg.versions[0] };
  }),
);
