import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  runtimes,
  servers,
  tags,
  listings,
  reference,
  needsNativeConfirmation,
  type Runtime,
  type Server,
} from "../core/catalog.ts";
import type { State, Command, Bridge } from "../core/client.ts";
import { preview, state } from "./preview.ts";
import "./app.css";
import { Review } from "./review.tsx";
import { Policies } from "./policies.tsx";
const call = (window as Window & { atlas?: Bridge }).atlas ?? preview;
function Mark({ n = 0 }: { n?: number }) {
  const designs = [
    "M24 4L30 18L44 24L30 30L24 44L18 30L4 24L18 18Z M24 4V44 M4 24H44",
    "M10 16L24 9L38 16V33L24 40L10 33Z M10 16L24 24L38 16 M24 24V40 M17 13L31 20",
    "M9 12H39V32H23L14 39V32H9Z M16 20H32 M16 25H26",
    "M4 25H15L20 12L27 36L33 22L37 25H44",
    "M8 9H40V33H8Z M16 40H32 M24 33V40 M14 25L21 18L26 23L34 15",
    "M32 9A16 16 0 1 0 40 31A16 16 0 0 1 32 9Z",
    "M9 12L24 17L39 12V34L24 39L9 34Z M24 17V39",
  ];
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d={designs[n % designs.length]} />
    </svg>
  );
}
function App() {
  const [view, setView] = useState("policies");
  const policies = view === "policies";
  const [s, set] = useState<State | undefined>(
      call === preview ? state : undefined,
    ),
    [busy, wait] = useState(false),
    [error, fail] = useState("");
  const [r, runtime] = useState<Runtime>("VanaCore"),
    [sv, server] = useState<Server>("Retail"),
    [tag, filter] = useState(""),
    [q, search] = useState(""),
    [id, select] = useState(""),
    [idx, version] = useState(0),
    [sid, location] = useState(""),
    [pid, profile] = useState(""),
    [name, rename] = useState(""),
    [saved, only] = useState(false);
  async function run(cmd: Command) {
    wait(true);
    fail("");
    try {
      const next = await call(cmd);
      set(next);
      if (cmd.action === "setup") location(next.setups.at(-1)?.id ?? "");
      if (cmd.action === "profile") {
        profile(next.profiles.at(-1)?.id ?? "");
        rename("");
      }
    } catch (e) {
      fail(String(e));
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    void run({ action: "refresh" });
  }, []);
  const refresh = (
    <button disabled={busy} onClick={() => run({ action: "refresh" })}>
      ↻　Refresh
    </button>
  );
  if (!s)
    return (
      <main>
        {error || "Opening catalog…"} {refresh}
      </main>
    );
  const all = listings(s.catalog, r, sv);
  const setups = s.setups.filter((x) => x.runtime === r && x.server === sv);
  const profiles = s.profiles.filter((x) =>
    setups.some((y) => y.id === x.setup),
  );
  const active = profiles.find((x) => x.id === pid);
  const rows = all.filter(
    ({ a, p }) =>
      (!saved || active?.members.includes(p.id)) &&
      (!tag || a.tags.some((t) => t === tag)) &&
      a.name.toLowerCase().includes(q.toLowerCase()),
  );
  const row = rows.find((x) => x.p.id === id) ?? rows[0];
  const options = setups.filter((x) => x.kind === row?.p.kind);
  const setup = options.find((x) => x.id === sid) ?? options.at(-1);
  const installed = s.installs.find(
    (x) => x.setup === setup?.id && x.pkg === row?.p.id,
  );
  const v = row?.p.versions[idx] ?? row?.p.versions[0];
  const reset = () => {
    version(0);
    select("");
  };
  const clear = () => {
    reset();
    profile("");
    only(false);
    location("");
  };
  function action(action: "install" | "rollback" | "uninstall") {
    if (setup)
      void run({
        action,
        setup: setup.id,
        pkg: row.p.id,
        index: row.p.versions.indexOf(v),
      });
  }
  return (
    <>
      <header>
        <Mark />
        <strong>VanaAtlas</strong>
        <span>FFXI ADDON MANAGER</span>
        <nav aria-label="View">
          <button aria-pressed={policies} onClick={() => setView("policies")}>
            Server approvals
          </button>
          <button
            id="review"
            aria-pressed={view === "review"}
            onClick={() => setView("review")}
          >
            Addon catalog
          </button>
          <button
            id="open-catalog"
            aria-pressed={view === "install"}
            onClick={() => setView("install")}
          >
            {s.demo ? "Install demo" : "Installer"}
          </button>
        </nav>
        {view === "install" && (
          <>
            <small>
              {s.checked
                ? "Checked " + new Date(s.checked).toLocaleTimeString()
                : "Offline"}
            </small>
            {refresh}
          </>
        )}
      </header>
      {view === "review" ? (
        <Review />
      ) : policies ? (
        <Policies />
      ) : (
        <main>
          {s.notice && <div className="notice">{s.notice}</div>}
          {error && <div role="alert">{error}</div>}
          <div className="heading">
            <h1>Catalog</h1>
            <nav>
              {runtimes.map((x) => (
                <button
                  key={x}
                  aria-pressed={x === r}
                  onClick={() => {
                    runtime(x);
                    clear();
                  }}
                >
                  {x}
                </button>
              ))}
            </nav>
            <select
              aria-label="Server"
              value={sv}
              onChange={(e) => {
                server(e.target.value as Server);
                clear();
              }}
            >
              {servers.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
          <section>
            <article>
              <div className="line">
                <input
                  type="search"
                  placeholder="Search catalog"
                  value={q}
                  onChange={(e) => {
                    search(e.target.value);
                    reset();
                  }}
                />
                <select
                  aria-label="Tag"
                  value={tag}
                  onChange={(e) => {
                    filter(e.target.value);
                    reset();
                  }}
                >
                  <option value="">All tags</option>
                  {tags.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="line">
                <select
                  aria-label="Profile"
                  value={pid}
                  onChange={(e) => {
                    profile(e.target.value);
                    only(false);
                    location(
                      profiles.find((p) => p.id === e.target.value)?.setup ??
                        "",
                    );
                  }}
                >
                  <option value="">Local profiles</option>
                  {profiles.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.name} ({x.members.length})
                    </option>
                  ))}
                </select>
                <button
                  disabled={!active}
                  aria-pressed={saved}
                  onClick={() => {
                    only(!saved);
                    reset();
                  }}
                >
                  Saved only
                </button>
              </div>
              <h4>{rows.length} PACKAGES</h4>
              {rows.map(({ a, p }) => (
                <button
                  key={p.id}
                  className="item"
                  aria-pressed={row.p === p}
                  onClick={() => {
                    select(p.id);
                    version(0);
                  }}
                >
                  <i>
                    <Mark n={s.catalog.addons.indexOf(a)} />
                  </i>
                  <div>
                    <b>{a.name}</b>
                    <small>
                      {p.origin === "VanaCore" ? "VanaCore-native" : p.origin}{" "}
                      {p.kind}
                    </small>
                  </div>
                  <small>{p.versions[0].version}</small>
                </button>
              ))}
              {!rows.length && <p>No matches. Try another filter.</p>}
            </article>
            {row && (
              <aside>
                <div className="line">
                  <i>
                    <Mark n={s.catalog.addons.indexOf(row.a)} />
                  </i>
                  <div>
                    <h2>{row.a.name}</h2>
                    <small>
                      {row.p.origin} ·{" "}
                      {row.p.kind === "plugin" ? "Native plugin" : "Lua addon"}{" "}
                      · {row.a.author}
                    </small>
                  </div>
                </div>
                <p>{row.a.summary}</p>
                {row.a.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
                <dl>
                  <dt>Source</dt>
                  <dd>
                    {s.demo ? (
                      "Generated sample"
                    ) : (
                      <a href={row.a.repo} target="_blank" rel="noreferrer">
                        {row.a.repo.slice(19)}
                      </a>
                    )}
                  </dd>
                  <dt>License</dt>
                  <dd>{row.a.license ?? "Unknown"}</dd>
                  <dt>{sv} policy</dt>
                  <dd>
                    {row.policy.status}{" "}
                    {row.policy.source && (
                      <a
                        target="_blank"
                        rel="noreferrer"
                        href={row.policy.source}
                      >
                        Policy
                      </a>
                    )}{" "}
                    {row.policy.condition}
                  </dd>
                  <dt>Installed</dt>
                  <dd>
                    {installed?.version.version ?? "Not installed"}{" "}
                    {installed &&
                      reference(installed.version) !==
                        reference(row.p.versions[0]) &&
                      " · Update available"}
                  </dd>
                </dl>
                <h4>INSTALLATION</h4>
                <div className="line">
                  <select
                    aria-label="Version"
                    value={row.p.versions.indexOf(v)}
                    onChange={(e) => version(+e.target.value)}
                  >
                    {row.p.versions.map((x, i) => (
                      <option key={i} value={i}>
                        {x.version}
                        {i === 0 ? " · Latest" : ""}
                      </option>
                    ))}
                  </select>
                  <small>{reference(v)}</small>
                  {v.notes && (
                    <a target="_blank" rel="noreferrer" href={v.notes}>
                      Release notes
                    </a>
                  )}
                </div>
                <div className="line">
                  {setup && (
                    <select
                      aria-label="Location"
                      value={setup.id}
                      onChange={(e) => location(e.target.value)}
                    >
                      {options.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.folder}
                        </option>
                      ))}
                    </select>
                  )}
                  <button
                    disabled={busy}
                    onClick={() =>
                      run({
                        action: "setup",
                        server: sv,
                        runtime: r,
                        kind: row.p.kind,
                      })
                    }
                  >
                    +{" "}
                    {s.demo
                      ? "Add demo location"
                      : "Choose " + row.p.kind + "s folder"}
                  </button>
                </div>
                {needsNativeConfirmation(row.p.kind, v) && (
                  <p>
                    This package uses native code. Review its source before
                    installing.
                  </p>
                )}
                <div className="line">
                  <button
                    className="primary"
                    disabled={
                      busy ||
                      !setup ||
                      (installed &&
                        (s.demo || installed.version.sha256 === v.sha256) &&
                        reference(installed.version) === reference(v))
                    }
                    onClick={() => action("install")}
                  >
                    {installed ? "Install selected version" : "Install"}
                  </button>
                  {installed?.previous && (
                    <button disabled={busy} onClick={() => action("rollback")}>
                      Roll back to {installed.previous.version}
                    </button>
                  )}
                  {installed && (
                    <button disabled={busy} onClick={() => action("uninstall")}>
                      Uninstall
                    </button>
                  )}
                </div>
                {setup && (
                  <>
                    <h4>LOCAL PROFILE</h4>
                    {active?.setup === setup.id && (
                      <button
                        disabled={busy}
                        onClick={() =>
                          run({
                            action: "toggle",
                            profile: active.id,
                            pkg: row.p.id,
                          })
                        }
                      >
                        {active.members.includes(row.p.id)
                          ? "Remove from "
                          : "Save to "}
                        {active.name}
                      </button>
                    )}
                    <form
                      className="line"
                      onSubmit={(e) => {
                        e.preventDefault();
                        run({
                          action: "profile",
                          setup: setup.id,
                          name: name.trim(),
                        });
                      }}
                    >
                      <input
                        placeholder="New profile name"
                        value={name}
                        onChange={(e) => rename(e.target.value)}
                      />
                      <button disabled={busy || !name.trim()}>
                        Create profile
                      </button>
                    </form>
                  </>
                )}
              </aside>
            )}
          </section>
        </main>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
