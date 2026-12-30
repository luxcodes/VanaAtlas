import type { Dependencies } from "../core/catalog.ts";
import type { trials } from "./recipes.ts";
import data from "./source-audit.json" with { type: "json" };

export const kinds = [
  "Addon",
  "Plugin",
  "Standalone",
  "Library",
  "Built-in",
  "Unknown",
] as const;
export const labels = {
  runtime: "Runtime modules",
  bundled: "Bundled modules",
  nativeFiles: "DLL files",
  nativeLoads: "Native loads",
  imports: "DLL imports",
  unresolved: "Unresolved modules",
  dynamic: "Dynamic loads in",
} satisfies Record<keyof Dependencies, string>;

type Finding = {
  platform: string;
  kind: (typeof kinds)[number];
  entry?: string;
  dependencies?: Dependencies;
  note?: string;
  repo?: string;
  folder?: string;
  sha?: string;
  url?: string;
};
const candidates = data as Record<string, Finding[]>;

export function audit(key: string, recipes: typeof trials) {
  const tested: Finding[] = recipes.map(
    ({ platform, pkg, version, addon }) => ({
      platform,
      kind: pkg.kind === "plugin" ? "Plugin" : "Addon",
      entry: version.recipe.entryPoint,
      dependencies: version.recipe.dependencies,
      url:
        addon.repo +
        (version.ref.type === "commit"
          ? "/tree/" + version.ref.sha
          : "/releases/tag/" + encodeURIComponent(version.ref.tag)),
    }),
  );
  const rows = [...tested, ...(candidates[key] ?? [])];
  return rows.map((r) => {
    const d = r.dependencies;
    const flags = [
      r.note,
      rows.some((other) => other !== r && other.platform === r.platform)
        ? "Multiple candidates"
        : undefined,
      d?.unresolved?.length ? "Resolve imports" : undefined,
      d?.dynamic?.length ? "Trace dynamic loads" : undefined,
      d?.nativeFiles?.length || d?.nativeLoads?.length
        ? "Review native code"
        : undefined,
    ].filter(Boolean);
    const url = r.repo
      ? "https://github.com/" +
        r.repo +
        "/tree/" +
        r.sha +
        (r.folder
          ? "/" + r.folder.split("/").map(encodeURIComponent).join("/")
          : "")
      : r.url;
    return { ...r, url, tested: tested.includes(r), flags };
  });
}
