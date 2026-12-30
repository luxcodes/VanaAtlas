import { catalogSchema } from "../core/catalog.ts";
import scanned from "./dependencies.json" with { type: "json" };
import archives from "./archives.json" with { type: "json" };
export const trials = archives.flatMap((archive) =>
  archive.recipes.map((recipe) => {
    const { key, root, files, config, platform } = recipe;
    const origin = platform === "Ashita" ? "Ashita v4" : "Windower";
    const kind =
      "kind" in recipe && recipe.kind === "plugin" ? "plugin" : "addon";
    const identity = platform + ":" + key;
    const evidence = scanned[identity as keyof typeof scanned];
    if (!evidence || evidence.sha256 !== archive.sha256)
      throw Error("Refresh dependency scan: " + identity);
    const destination =
      kind === "plugin"
        ? undefined
        : (("destination" in recipe ? recipe.destination : undefined) ??
          root?.split("/").at(-1));
    if (kind === "addon" && !destination)
      throw Error("Missing trial destination: " + key);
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
        entryPoint: evidence.entryPoint,
        dependencies: evidence.dependencies,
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
          name: destination ?? key,
          author: ("author" in recipe ? recipe.author : undefined) ?? "Unknown",
          repo: "https://github.com/" + archive.repo,
          summary: "Archive layout trial",
          tags: [],
          policies: [],
          packages: [
            {
              id,
              kind,
              path:
                kind === "plugin" ? root + "/" + files[0] : (root ?? files[0]),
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
