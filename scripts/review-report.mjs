import { writeFileSync } from "node:fs";
import { backlog } from "../src/review/index.ts";
const lines = [
  "# Package review",
  "",
  "The original 280 names without server-provided links are tracked by platform. A successful trial verifies archive contents and filesystem operations only. No game client or downloaded code ran. See the Addon catalog for exact mappings and policy details.",
  "",
  "## Progress by name",
  "",
  "| Status | Names |",
  "|---|---:|",
  ...["Layout tested", "Needs review", "Docs only", "No source"].map(
    (s) => `| ${s} | ${backlog.filter((g) => g.status === s).length} |`,
  ),
  "",
  "Each name counts once. Tested names may still need review on another platform. Legacy entries require an Ashita v4 match. Native entries need interface or executable checks. Documentation links only identify launcher components. Standalone programs are outside addon installation.",
  "",
  "## Candidate links requiring review",
  "",
  "| Name | Platform | Review type | Candidate | Open question |",
  "|---|---|---|---|---|",
];
for (const g of backlog)
  for (const c of g.leads)
    lines.push(
      `| ${g.name} | ${c.platform} | ${c.category} | [${c.url.split("/").slice(3, 5).join("/")}](${c.url}) | ${c.reason} |`,
    );
lines.push(
  "",
  "## No candidate on any platform",
  "",
  "Names here may be launcher components, standalone tools or aliases.",
  "",
  ...backlog
    .filter((g) => g.status === "No source")
    .map((g) => "- " + g.name + " — " + g.unresolved.join(", ")),
);
lines.push(
  "",
  "## Additional platforms without a match",
  "",
  ...backlog
    .filter(
      (g) =>
        g.status !== "No source" &&
        g.status !== "Docs only" &&
        g.unresolved.length,
    )
    .map((g) => "- " + g.name + " — " + g.unresolved.join(", ")),
);
lines.push(
  "",
  "## Tested layouts",
  "",
  "| Name | Platform | Source | Pinned version | Files |",
  "|---|---|---|---|---|",
);
for (const g of backlog)
  for (const t of g.recipes) {
    const v = t.version;
    const ref = v.ref.type === "commit" ? v.ref.sha : v.ref.tag;
    const url =
      t.addon.repo +
      (v.ref.type === "commit"
        ? "/tree/" + ref + "/" + t.pkg.path.split("/").slice(1).join("/")
        : "/releases/tag/" + ref);
    lines.push(
      `| ${g.name} | ${t.platform} | [${t.addon.repo.slice(19)}](${url}) | ${ref.slice(0, 12)} | ${v.recipe.files.length} |`,
    );
  }
writeFileSync("docs/package-review.md", lines.join("\n") + "\n");
