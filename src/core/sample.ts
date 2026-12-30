import {
  runtimes,
  catalogSchema,
  type Runtime,
  type Kind,
  type Package,
  type Snapshot,
  type Catalog,
  type tags,
} from "./catalog.ts";
const examples: [string, string, Runtime, Kind, (typeof tags)[number][]][] = [
  [
    "Wayfinder",
    "Keep a compact compass and zone coordinates beside your map as you travel.",
    "VanaCore",
    "addon",
    ["Maps", "Interface"],
  ],
  [
    "Satchel",
    "Search across storage bags and track your remaining inventory space.",
    "Windower",
    "addon",
    ["Inventory"],
  ],
  [
    "Echo Log",
    "Group party messages and highlight important chat lines.",
    "Ashita v4",
    "addon",
    ["Chat", "Interface"],
  ],
  [
    "Pulse",
    "Monitor status effects and recast timers during combat.",
    "Windower",
    "addon",
    ["Combat"],
  ],
  [
    "Frame Watch",
    "Display frame timing and performance statistics in a compact overlay.",
    "Ashita v4",
    "plugin",
    ["Utility"],
  ],
  [
    "Moonrise",
    "Track the lunar cycle and in-game time.",
    "VanaCore",
    "plugin",
    ["Utility"],
  ],
  [
    "Field Notes",
    "Save personal notes for each zone.",
    "Windower",
    "plugin",
    ["Maps"],
  ],
];
export function sample() {
  const repo = "https://github.com/luxcodes/VanaAtlas";
  const addons: Catalog["addons"] = examples.map(
    ([name, summary, origin, kind, tags], i) => {
      const id = name.toLowerCase().replace(" ", "-");
      const versions: Snapshot[] = ["1.2.0", "1.1.0"].map((version) => ({
        version,
        ref: {
          type: "release",
          releaseId: String(i * 10 + (version === "1.2.0" ? 2 : 1)),
          tag: "v" + version,
        },
        url: repo + "/releases/download/v" + version + "/" + id + ".zip",
        sha256: "0".repeat(64),
        recipe: {
          destination: "Atlas-" + id,
          files: [{ from: "sample.txt", to: "sample.txt" }],
        },
      }));
      const pkg: Package = {
        id,
        origin,
        kind,
        path: id,
        supports: runtimes.filter((r) => r === origin || r === "VanaCore"),
        versions,
      };
      return {
        name,
        summary,
        id,
        tags,
        repo,
        author: "VanaAtlas demo",
        packages: [pkg],
        policies: [],
      };
    },
  );
  return catalogSchema.parse({ schema: 1, revision: "sample", addons });
}
