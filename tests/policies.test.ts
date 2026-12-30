import test from "node:test";
import assert from "node:assert/strict";
import { directory, lists, searchDirectory } from "../src/policies/index.ts";
test("retain source counts, restrictions and direct links", () => {
  assert.deepEqual(
    lists.map((l) => l.entries.length),
    [489, 469, 226, 56],
  );
  assert.deepEqual(
    lists.map((l) => l.entries.filter((e) => e.link).length),
    [82, 0, 226, 0],
  );
  assert.equal(lists[0].entries.filter((e) => e.disallowed).length, 144);
  assert.equal(searchDirectory("Unbound XI", "", "Allowed", "").length, 280);
  assert.equal(
    searchDirectory("Phoenix XI", "Standalone", "Allowed", "").length,
    2,
  );
});
test("different platforms and servers never inherit approvals or links by name", () => {
  const enemy = directory
    .find((g) => g.key === "enemybar")!
    .entries.filter((e) => e.server === "Phoenix XI");
  assert.equal(
    enemy.find((e) => e.platform === "Ashita")?.status,
    "Conditional",
  );
  assert.equal(
    enemy.find((e) => e.platform === "Windower")?.status,
    "Approved",
  );
  assert.equal(
    searchDirectory("Horizon XI", "Ashita", "Allowed", "ja0wait").length,
    0,
  );
  assert.equal(
    searchDirectory("Horizon XI", "Ashita", "Disallowed", "ja0wait").length,
    1,
  );
  assert.equal(
    searchDirectory("Phoenix XI", "Ashita", "Allowed", "sequencer")[0]
      .matches[0].link,
    undefined,
  );
  assert.equal(
    searchDirectory("Unbound XI", "Ashita", "Allowed", "sequencer")[0].matches
      .length,
    2,
  );
  assert.equal(
    searchDirectory("Horizon XI", "Ashita", "Allowed", "consolidatedui")[0]
      .name,
    "HXUI",
  );
});
test("same-name variants keep both repositories", () => {
  const simple = searchDirectory(
    "Unbound XI",
    "Ashita",
    "Allowed",
    "simplelog",
  ).find((g) => g.key === "simplelog")!;
  assert.equal(new Set(simple.matches.map((e) => e.link)).size, 2);
});
