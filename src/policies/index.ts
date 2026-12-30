import { z } from "zod";
import horizon from "./horizon.json" with { type: "json" };
import phoenix from "./phoenix.json" with { type: "json" };
import unbound from "./unbound.json" with { type: "json" };
import launcher from "./launcher.json" with { type: "json" };
import type { Server } from "../core/catalog.ts";

export const sources = {
  "Horizon XI": "https://horizonxi.com/addons",
  "Phoenix XI": "https://phoenix-xi.com/approved-addons",
  "Unbound XI": "https://wiki.unboundxi.net/wiki/Approved_Add-ons",
} satisfies Record<Exclude<Server, "Retail">, string>;
export type PrivateServer = keyof typeof sources;
export const privateServers = Object.keys(sources) as PrivateServer[];
const data = z.object({
  checked: z.iso.date(),
  entries: z.array(
    z
      .object({
        name: z.string().trim().min(1),
        platform: z.enum(["Ashita", "Windower", "Both", "Standalone"]),
        link: z
          .url({
            protocol: /^https$/,
            hostname: /^(github\.com|git\.ashitaxi\.com|www\.nexusmods\.com)$/,
          })
          .optional(),
        note: z.string().optional(),
        condition: z.string().optional(),
        disallowed: z.literal(true).optional(),
        kind: z.enum(["Addon", "Plugin"]).optional(),
        author: z.string().optional(),
      })
      .strict(),
  ),
});
export const lists = [
  {
    server: "Horizon XI",
    source: sources["Horizon XI"],
    ...data.parse(horizon),
  },
  {
    server: "Phoenix XI",
    source: sources["Phoenix XI"],
    ...data.parse(phoenix),
  },
  {
    server: "Unbound XI",
    source: sources["Unbound XI"],
    ...data.parse(unbound),
  },
  {
    server: "Unbound XI",
    source: "https://wiki.unboundxi.net/wiki/Add-ons_and_Plugins",
    ...data.parse(launcher),
  },
] as const;
function expand({ server, source, checked, entries }: (typeof lists)[number]) {
  return entries.flatMap((entry) => {
    const platforms =
      entry.platform === "Both"
        ? (["Ashita", "Windower"] as const)
        : [entry.platform];
    const status = entry.disallowed
      ? ("Disallowed" as const)
      : entry.condition
        ? ("Conditional" as const)
        : ("Approved" as const);
    return platforms.map((platform) => ({
      ...entry,
      platform,
      status,
      server,
      source,
      checked,
    }));
  });
}
export type Evidence = ReturnType<typeof expand>[number];
export type Group = { name: string; key: string; entries: Evidence[] };
// A display grouping only. Never infer package IDs, downloads or compatibility from names.
const groups = new Map<string, Group>();
for (const entry of lists.flatMap(expand)) {
  const name =
    entry.name === "ConsolidatedUI" && entry.server === "Horizon XI"
      ? "HXUI"
      : entry.name;
  const key = name.toLowerCase();
  const group = groups.get(key) ?? { name, key, entries: [] as Evidence[] };
  group.entries.push(entry);
  groups.set(key, group);
}
export const directory = [...groups.values()].sort((a, b) =>
  a.name.localeCompare(b.name, "en"),
);
export function searchDirectory(
  server: PrivateServer,
  platform: string,
  status: string,
  query: string,
) {
  const term = query.trim().toLowerCase();
  return directory.flatMap((group) => {
    if (!group.entries.some((e) => e.name.toLowerCase().includes(term)))
      return [];
    const matches = group.entries.filter(
      (e) =>
        e.server === server &&
        (!platform || e.platform === platform) &&
        (status === "Allowed" ? !e.disallowed : !status || status === e.status),
    );
    return matches.length ? [{ ...group, matches }] : [];
  });
}
