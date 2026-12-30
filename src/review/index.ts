import candidates from "./candidates.json" with { type: "json" };
import { directory } from "../policies/index.ts";
import { trials } from "./recipes.ts";

export const inventory = directory.flatMap((group) => {
  const entries = group.entries.filter((e) => !e.disallowed);
  if (!entries.length) return [];
  const links = entries.filter((e) => e.link);
  const recipes = trials.filter((t) => t.key === group.key);
  const leads = candidates.filter((c) => c.key === group.key);
  const unresolved = [...new Set(entries.map((e) => e.platform))].filter(
    (p) => ![...recipes, ...leads, ...links].some((x) => x.platform === p),
  );
  const status = links.length
    ? "Server link"
    : recipes.length
      ? "Layout tested"
      : leads.length
        ? "Needs review"
        : "No source";
  return [{ ...group, entries, links, recipes, leads, unresolved, status }];
});
export const backlog = inventory.filter((g) => !g.links.length);
