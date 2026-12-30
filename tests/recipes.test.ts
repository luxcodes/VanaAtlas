import { test } from "node:test";
import assert from "node:assert/strict";
import { trials } from "../src/review/recipes.ts";
import { directory } from "../src/policies/index.ts";
import { adapters } from "../src/core/install.ts";
test("trial plans are scoped to an allowed name and platform without certifying a fork", () => {
  assert.equal(trials.length, 111);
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
    ["Layout tested", "Needs review", "No source"].map(
      (status) => backlog.filter((g) => g.status === status).length,
    ),
    [105, 61, 114],
  );
  for (const g of backlog)
    for (const c of g.leads) {
      assert.equal(new URL(c.url).origin, "https://github.com");
      assert.ok(c.reason);
      assert.ok(g.entries.some((e) => e.platform === c.platform));
      assert.ok(!g.recipes.some((t) => t.platform === c.platform));
    }
});
