import { audit } from "./audit.ts";
import candidates from "./candidates.json" with { type: "json" };
import { directory } from "../policies/index.ts";
import { trials } from "./recipes.ts";

export const reviewCategories = [
  "Legacy",
  "Native",
  "Standalone",
  "Documentation",
] as const;
export const inventory = directory.flatMap((group) => {
  const entries = group.entries.filter((e) => !e.disallowed);
  if (!entries.length) return [];
  const links = entries.filter((e) => e.link);
  const recipes = trials.filter((t) => t.key === group.key);
  const leads = candidates
    .filter((c) => c.key === group.key)
    .map((c) => ({ ...c, category: c.category ?? "Review" }));
  const references = leads.filter((c) => c.category === "Documentation");
  const projects = leads.filter((c) => c.category !== "Documentation");
  const unresolved = [...new Set(entries.map((e) => e.platform))].filter(
    (p) => ![...recipes, ...projects, ...links].some((x) => x.platform === p),
  );
  const status = links.length
    ? "Server link"
    : recipes.length
      ? "Layout tested"
      : projects.length
        ? "Needs review"
        : references.length
          ? "Docs only"
          : "No source";
  const findings = audit(group.key, recipes);
  return [
    { ...group, findings, entries, links, recipes, leads, unresolved, status },
  ];
});
export const backlog = inventory.filter((g) => !g.links.length);
