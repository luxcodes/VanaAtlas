import { test } from "node:test";
import assert from "node:assert/strict";
import { trials } from "../src/review/recipes.ts";
import { directory } from "../src/policies/index.ts";
import { adapters } from "../src/core/install.ts";
test("trial plans are scoped to an allowed name and platform without certifying a fork", () => {
  assert.equal(trials.length, 143);
  assert.equal(new Set(trials.map((t) => t.pkg.id)).size, trials.length);
  for (const { key, platform, pkg, version, addon } of trials) {
    assert.ok(
      directory
        .find((g) => g.key === key)
        ?.entries.some((e) => !e.disallowed && e.platform === platform),
    );
    assert.deepEqual(addon.policies, []);
    const plan = adapters[pkg.origin].plan(pkg, version);
    const folder = version.recipe.destination!.toLowerCase();
    assert.ok(
      plan.some((f) => f.path.toLowerCase() === folder + "/" + folder + ".lua"),
    );
    assert.ok(plan.every((f) => !f.path.match(/\.(dll|exe|bat)$/i)));
  }
});
test("Chains server variants and SimpleLog forks stay independent", () => {
  for (const key of ["chains (", "simplelog ("]) {
    const variants = trials.filter((t) => t.key.startsWith(key));
    assert.equal(variants.length, 2);
    assert.notEqual(variants[0].version.sha256, variants[1].version.sha256);
    assert.notEqual(variants[0].version.url, variants[1].version.url);
  }
});

import { inventory, backlog } from "../src/review/index.ts";
test("catalog tracks all original names and keeps untested sources separate", () => {
  assert.equal(inventory.length, 552);
  assert.equal(backlog.length, 280);
  assert.deepEqual(
    ["Layout tested", "Needs review", "Docs only", "No source"].map(
      (status) => backlog.filter((g) => g.status === status).length,
    ),
    [137, 112, 5, 26],
  );
  for (const g of backlog)
    for (const c of g.leads) {
      assert.equal(new URL(c.url).origin, "https://github.com");
      assert.ok(c.reason);
      assert.ok(g.entries.some((e) => e.platform === c.platform));
      assert.ok(!g.recipes.some((t) => t.platform === c.platform));
    }
});
test("repository roots and nested packages map to exact runtime folders", () => {
  const trial = (key: string) => trials.find((t) => t.key === key)!;
  const dparty = trial("dparty").version.recipe;
  assert.match(dparty.root!, /^DParty-[a-f0-9]{40}$/);
  assert.equal(dparty.destination, "DParty");
  assert.ok(dparty.files.find((f) => f.to === "data/settings.xml")?.config);
  assert.equal(trial("tirem/emotes").version.recipe.destination, "Emotes");
  assert.deepEqual(
    trial("eramobdrops")
      .version.recipe.files.map((f) => f.to)
      .sort(),
    ["EraMobDrops.lua", "mobs_drops.db"],
  );
  assert.ok(
    trials.every(
      (t) =>
        !t.version.recipe.destination?.includes(
          t.version.ref.type === "commit" ? t.version.ref.sha : "/",
        ),
    ),
  );
});
test("documentation is not a package and legacy matches cannot enter the v4 trial list", () => {
  const binder = backlog.find((g) => g.key === "binder")!;
  assert.equal(binder.status, "Docs only");
  assert.ok(binder.unresolved.includes("Windower"));
  for (const group of backlog) {
    for (const c of group.leads) {
      assert.ok(
        ["Legacy", "Native", "Standalone", "Documentation", "Review"].includes(
          c.category,
        ),
      );
      if (c.category === "Legacy") assert.equal(c.platform, "Ashita");
      if (c.category === "Documentation")
        assert.match(c.url, /^https:\/\/github\.com\/Windower\/docs\//);
    }
  }
});
test("ZIPs without a wrapper folder still install to a named directory", () => {
  const hush = trials.find((t) => t.key === "hush")!;
  assert.deepEqual(adapters["Ashita v4"].plan(hush.pkg, hush.version), [
    { source: "hush.lua", path: "hush/hush.lua", config: false },
  ]);
});
test("every linked project and recipe has a visible review record", () => {
  const flattened = inventory.flatMap((g) => g.recipes);
  assert.equal(flattened.length, trials.length);
  for (const group of inventory) {
    const keys = group.leads.map((c) => c.platform + ":" + c.url);
    assert.equal(keys.length, new Set(keys).size);
  }
  const delay = inventory.find((g) => g.key === "delaymenot")!;
  assert.equal(delay.status, "Needs review");
  assert.deepEqual(delay.leads.map((c) => c.category).sort(), [
    "Documentation",
    "Review",
  ]);
  assert.equal(
    backlog.find((g) => g.key === "cor tracker")?.leads[0].category,
    "Legacy",
  );
});
