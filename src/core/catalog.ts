import { z } from "zod";
export const runtimes = ["Windower", "Ashita v4", "VanaCore"] as const;
export const servers = [
  "Retail",
  "Horizon XI",
  "Phoenix XI",
  "Unbound XI",
] as const;
export const tags = [
  "Interface",
  "Combat",
  "Inventory",
  "Maps",
  "Chat",
  "Utility",
] as const;
export const runtime = z.enum(runtimes),
  server = z.preprocess((value) => {
    // Accept names from older schema 1 catalogs and saved locations.
    if (value === "HorizonXI") return "Horizon XI";
    if (value === "Phoenix") return "Phoenix XI";
    return value;
  }, z.enum(servers)),
  kind = z.enum(["addon", "plugin"]);
export type Runtime = z.infer<typeof runtime>;
export type Server = z.infer<typeof server>;
export type Kind = z.infer<typeof kind>;
const id = z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/);
const https = z.url({ protocol: /^https$/ });
export const safePath = z
  .string()
  .max(220)
  .refine(
    (p) =>
      p
        .split("/")
        .every(
          (s) =>
            /^[a-z0-9_@+.-][a-z0-9_@+ .()-]*$/i.test(s) &&
            !/[. ]$/.test(s) &&
            !/^(con|prn|aux|nul|com[0-9]|lpt[0-9]) *(\.|$)/i.test(s),
        ),
    "Unsafe Windows path",
  );
const names = z.array(z.string().min(1).max(256)).optional();
export const dependencies = z
  .object({
    bundled: names,
    runtime: names,
    unresolved: names,
    nativeFiles: z.array(safePath).optional(),
    nativeLoads: names,
    imports: names,
    dynamic: names,
  })
  .strict();
export type Dependencies = z.infer<typeof dependencies>;
const recipe = z.object({
  entryPoint: safePath.optional(),
  dependencies: dependencies.optional(),
  root: safePath.optional(),
  destination: safePath.optional(),
  files: z
    .array(
      z.object({
        from: safePath,
        to: safePath,
        config: z.boolean().optional(),
      }),
    )
    .min(1),
});
const snapshot = z.object({
  version: z.string().min(1),
  ref: z.discriminatedUnion("type", [
    z.object({
      type: z.literal("release"),
      releaseId: z.string().min(1),
      tag: z.string().min(1),
    }),
    z.object({
      type: z.literal("commit"),
      sha: z.string().regex(/^[a-f0-9]{40}$/),
    }),
  ]),
  url: https,
  sha256: z.string().regex(/^[0-9a-f]{64}$/),
  notes: https.optional(),
  recipe,
});
export type Snapshot = z.infer<typeof snapshot>;
export function needsNativeConfirmation(type: Kind, v: Snapshot) {
  const { files, dependencies: d } = v.recipe;
  return (
    type === "plugin" ||
    files.some((f) => /\.dll$/i.test(f.to)) ||
    !!(d?.nativeLoads?.length || d?.nativeFiles?.length)
  );
}
export const reference = (s: Snapshot) =>
  s.ref.type === "commit" ? s.ref.sha : s.ref.tag + " #" + s.ref.releaseId;
const pkg = z.object({
  id,
  origin: runtime,
  kind,
  supports: z.array(runtime).min(1),
  path: safePath,
  versions: z.array(snapshot).min(1),
});
export type Package = z.infer<typeof pkg>;
const policy = z
  .object({
    server,
    status: z.enum(["Approved", "Conditional", "Unlisted", "Disallowed"]),
    source: https.optional(),
    verified: z.iso.datetime().optional(),
    condition: z.string().trim().min(1).optional(),
  })
  .refine(
    (p) =>
      p.status === "Unlisted" ||
      !!(p.source && p.verified && (p.status !== "Conditional" || p.condition)),
  );
const addon = z.object({
  id,
  name: z.string().min(1),
  summary: z.string(),
  author: z.string().min(1),
  license: z.string().optional(),
  repo: z.string().regex(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/),
  tags: z.array(z.enum(tags)),
  policies: z.array(policy),
  packages: z.array(pkg).min(1),
});
export const catalogSchema = z
  .object({
    schema: z.literal(1),
    revision: z.string().min(1),
    addons: z.array(addon),
  })
  .refine((c) => {
    const unique = (xs: string[]) => new Set(xs).size === xs.length;
    return (
      unique(c.addons.map((a) => a.id)) &&
      unique(c.addons.flatMap((a) => a.packages.map((p) => p.id))) &&
      c.addons.every(
        (a) =>
          unique(a.policies.map((p) => p.server)) &&
          a.packages.every(
            (p) =>
              unique(p.versions.map(reference)) &&
              p.versions.every((v) => {
                const url = new URL(v.url);
                return (
                  !url.search &&
                  !url.hash &&
                  (v.ref.type === "commit"
                    ? v.url === a.repo + "/archive/" + v.ref.sha + ".zip"
                    : v.url.startsWith(
                        a.repo +
                          "/releases/download/" +
                          encodeURIComponent(v.ref.tag) +
                          "/",
                      ))
                );
              }),
          ),
      )
    );
  }, "Duplicate ID, policy or reference, or mismatched GitHub source");
export type Catalog = z.infer<typeof catalogSchema>;
export function listings(c: Catalog, r: Runtime, s: Server) {
  return c.addons.flatMap((a) =>
    a.packages
      .filter((p) => p.supports.includes(r))
      .map((p) => ({
        a,
        p,
        policy: a.policies.find((x) => x.server === s) ?? {
          server: s,
          status: "Unlisted" as const,
          source: undefined,
          condition: undefined,
          verified: undefined,
        },
      })),
  );
}
