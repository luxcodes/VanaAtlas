import { DatabaseSync } from "node:sqlite";
import { servers, listings } from "../src/core/catalog.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { mkdtempSync, readFileSync, rmSync, mkdirSync } from "node:fs";
import { openStore } from "../src/desktop/store.ts";
import { sample } from "../src/core/sample.ts";
import { hash } from "../src/core/install.ts";
import { request } from "../src/core/upstream.ts";
import yazl from "yazl";
const dialogs = { choose: async () => undefined, confirm: async () => false };
test("SQLite demo persists profiles, denies plugin installation and rolls back offline", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "va-"));
  let store = openStore(dir, dialogs);
  t.after(() => {
    store.close();
    rmSync(dir, { recursive: true, force: true });
  });
  const c = {
    action: "setup",
    runtime: "VanaCore",
    server: "Phoenix XI",
  } as const;
  const {
    setups: [{ id: setup, folder }],
  } = await store.run({ ...c, kind: "addon" });
  const {
    profiles: [{ id: profile }],
  } = await store.run({ action: "profile", setup, name: "Fishing" });
  const pkg = "satchel";
  await store.run({ action: "toggle", pkg, profile });
  const install = { action: "install", setup, pkg, index: 1 } as const;
  await store.run(install);
  await store.run({ ...install, index: 0 });
  store.close();
  store = openStore(dir, dialogs);
  const state = await store.run({ action: "refresh" });
  assert.deepEqual(state.profiles[0].members, [pkg]);
  assert.equal(state.installs[0].version.version, "1.2.0");
  await store.run({ ...install, action: "rollback" });
  assert.match(
    readFileSync(join(folder, "Atlas-satchel", "sample.txt"), "utf8"),
    /1.1.0/,
  );
  const { setups } = await store.run({ ...c, kind: "plugin" });
  const after = await store.run({
    ...install,
    setup: setups[1].id,
    pkg: "moonrise",
  });
  assert.equal(after.installs.length, 1);
});
test("HTTPS catalog, conditional refresh and pinned commit download survive offline mode", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "va-"));
  const folder = join(dir, "addons");
  mkdirSync(folder);
  const url = "https://example.org/catalog.json";
  const store = openStore(dir, { ...dialogs, choose: async () => folder }, url);
  t.after(() => {
    store.close();
    rmSync(dir, { recursive: true, force: true });
  });
  const zip = new yazl.ZipFile(),
    chunks: Buffer[] = [];
  zip.outputStream.on("data", (b) => chunks.push(b));
  zip.addBuffer(Buffer.from("ok"), "main-abc/source.txt");
  zip.end();
  await new Promise((resolve) => zip.outputStream.on("end", resolve));
  const archive = Buffer.concat(chunks);
  const catalog = sample();
  const a = catalog.addons[0],
    p = a.packages[0],
    v = p.versions[0];
  v.ref = { type: "commit", sha: "a".repeat(40) };
  v.url = a.repo + "/archive/" + v.ref.sha + ".zip";
  v.recipe.root = "main-abc";
  v.recipe.files[0].from = "source.txt";
  v.sha256 = hash(archive);
  let offline = false,
    conditional = false;
  t.mock.method(
    globalThis,
    "fetch",
    async (input: string, init: RequestInit) => {
      if (offline) throw Error("Offline");
      if (input === v.url) return new Response(new Uint8Array(archive));
      assert.equal(input, url);
      if (new Headers(init.headers).get("If-None-Match") === '"1"') {
        conditional = true;
        return new Response(null, { status: 304 });
      }
      return Response.json(catalog, { headers: { ETag: '"1"' } });
    },
  );
  await store.run({ action: "refresh" });
  await store.run({ action: "refresh" });
  assert.ok(conditional);
  const {
    setups: [{ id: setup }],
  } = await store.run({
    action: "setup",
    kind: "addon",
    runtime: "VanaCore",
    server: "Retail",
  });
  await store.run({ action: "install", pkg: p.id, setup, index: 0 });
  assert.equal(
    readFileSync(join(folder, "Atlas-wayfinder", "sample.txt"), "utf8"),
    "ok",
  );
  offline = true;
  const cached = await store.run({ action: "refresh" });
  assert.match(cached.notice, /failed/);
  assert.deepEqual(cached.catalog, catalog);
  await assert.rejects(request("http://example.org", 1024), /HTTPS/);
});

test("legacy server names preserve saved locations and cached server policies", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "va-"));
  const url = "https://example.org/catalog.json";
  openStore(dir, dialogs, url).close();
  const db = new DatabaseSync(join(dir, "atlas.sqlite"));
  const save = db.prepare("INSERT INTO settings VALUES(?,?)");
  const catalog = sample();
  const policy = {
    server: "HorizonXI",
    status: "Approved",
    source: "https://example.org/policy",
    verified: "2026-01-01T00:00:00Z",
  };
  const addons = catalog.addons.map((a) => ({ ...a, policies: [policy] }));
  save.run(
    "cache",
    JSON.stringify({ catalog: { ...catalog, addons }, checked: "", url }),
  );
  save.run(
    "setups",
    JSON.stringify([
      {
        id: "old",
        runtime: "Windower",
        server: "Phoenix",
        folder: "C:\\addons",
        kind: "addon",
      },
    ]),
  );
  db.close();
  const store = openStore(dir, dialogs, url);
  t.after(() => {
    store.close();
    rmSync(dir, { recursive: true, force: true });
  });
  t.mock.method(globalThis, "fetch", async () => {
    throw Error("offline");
  });
  const state = await store.run({ action: "refresh" });
  assert.deepEqual(servers, [
    "Retail",
    "Horizon XI",
    "Phoenix XI",
    "Unbound XI",
  ]);
  assert.equal(state.setups[0].server, "Phoenix XI");
  assert.equal(state.setups[0].id, "old");
  assert.equal(
    listings(state.catalog, "Windower", "Horizon XI")[0].policy.status,
    "Approved",
  );
  assert.equal(
    listings(state.catalog, "Windower", "Phoenix XI")[0].policy.status,
    "Unlisted",
  );
});

test("declining an addon DLL prevents the archive download", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "native-"));
  const folder = join(dir, "addons");
  mkdirSync(folder);
  const catalog = sample(),
    pkg = catalog.addons[0].packages[0];
  const recipe = pkg.versions[0].recipe;
  recipe.entryPoint = "demo.lua";
  recipe.files = [
    { from: "demo.lua", to: "demo.lua" },
    { from: "helper.dll", to: "helper.dll" },
  ];
  recipe.dependencies = { nativeFiles: ["helper.dll"] };
  let requests = 0,
    questions = 0;
  const store = openStore(
    dir,
    {
      choose: async () => folder,
      confirm: async (message) => {
        questions++;
        assert.match(message, /helper\.dll/);
        return false;
      },
    },
    "https://example.org/list",
  );
  t.after(() => {
    store.close();
    rmSync(dir, { recursive: true, force: true });
  });
  t.mock.method(globalThis, "fetch", async () => {
    requests++;
    return Response.json(catalog);
  });
  await store.run({ action: "refresh" });
  const {
    setups: [setup],
  } = await store.run({
    action: "setup",
    kind: "addon",
    runtime: "VanaCore",
    server: "Retail",
  });
  const after = await store.run({
    action: "install",
    pkg: pkg.id,
    setup: setup.id,
    index: 0,
  });
  assert.equal(questions, 1);
  assert.equal(requests, 1);
  assert.equal(after.installs.length, 0);
});
