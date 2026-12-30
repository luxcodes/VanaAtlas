import { inventory } from "../review/index.ts";
import { useState } from "react";
import {
  privateServers,
  searchDirectory,
  sources,
  lists,
  type PrivateServer,
  type Evidence,
} from "../policies/index.ts";
const guidance = {
  "Horizon XI":
    "Unlisted tools are prohibited. Check the specific platform and build before use.",
  "Phoenix XI":
    "Only reviewed tools and scripts are allowed. Respect the six-line macro limit and avoid actions unavailable in normal play.",
  "Unbound XI":
    "Includes launcher addons and plugins. Check the listed Ashita version and build.",
};
function EvidenceRow({ e }: { e: Evidence }) {
  return (
    <div className="evidence">
      <div>
        <b>{e.name}</b> · {e.platform} {e.kind}{" "}
        <strong data-status={e.status}>{e.status}</strong>
      </div>
      {e.author && <small>By {e.author}</small>}
      {e.condition && <p className="notice">{e.condition}</p>}
      {e.note && <p>{e.note}</p>}
      {e.link ? (
        <a href={e.link} target="_blank" rel="noreferrer">
          {new URL(e.link).hostname === "github.com"
            ? e.link.split("/").slice(3, 5).join("/")
            : "Listed source"}{" "}
          ↗
        </a>
      ) : (
        <small>
          {e.kind
            ? "Available from the launcher"
            : "No package link on this list"}
        </small>
      )}
    </div>
  );
}
export function Policies() {
  const [server, setServer] = useState<PrivateServer>("Horizon XI");
  const [platform, setPlatform] = useState(""),
    [status, setStatus] = useState("Allowed"),
    [q, search] = useState(""),
    [key, choose] = useState("");
  const rows = searchDirectory(server, platform, status, q);
  const row = rows.find((g) => g.key === key) ?? rows[0];
  const checked = lists.find((l) => l.server === server)!.checked;
  return (
    <main className="policies">
      <div className="heading">
        <h1>Server approvals</h1>
        <nav>
          {privateServers.map((s) => (
            <button
              key={s}
              aria-pressed={s === server}
              onClick={() => {
                setServer(s);
                setPlatform("");
                setStatus("Allowed");
              }}
            >
              {s}
            </button>
          ))}
        </nav>
      </div>
      <p>
        {guidance[server]}{" "}
        <a target="_blank" rel="noreferrer" href={sources[server]}>
          Server rules ↗
        </a>
      </p>
      <section>
        <article>
          <div className="line">
            <input
              type="search"
              aria-label="Search approvals"
              placeholder="Search addons and plugins"
              value={q}
              onChange={(e) => search(e.target.value)}
            />
          </div>
          <div className="line">
            <select
              aria-label="Listed platform"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
            >
              <option value="">All platforms</option>
              <option>Ashita</option>
              <option>Windower</option>
              {server === "Phoenix XI" && <option>Standalone</option>}
            </select>
            <select
              aria-label="Approval status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Allowed">Approved + conditional</option>
              <option>Approved</option>
              <option>Conditional</option>
              {server === "Horizon XI" && (
                <>
                  <option>Disallowed</option>
                  <option value="">All statuses</option>
                </>
              )}
            </select>
          </div>
          <h4>
            {rows.length} NAMES · CHECKED {checked}
          </h4>
          <div
            className="results"
            key={[server, platform, status, q].join(":")}
          >
            {rows.map((g) => (
              <button
                className="item"
                key={g.key}
                aria-pressed={g === row}
                onClick={() => choose(g.key)}
              >
                <div>
                  <b>{g.name}</b>
                  <small>
                    {[...new Set(g.matches.map((m) => m.platform))].join(" · ")}
                  </small>
                </div>
                <small>
                  {[...new Set(g.matches.map((m) => m.status))].join(" / ")}
                </small>
              </button>
            ))}
            {!row && (
              <p>
                No entries match these filters. Missing entries do not imply
                permission.
              </p>
            )}
          </div>
        </article>
        {row && (
          <aside>
            <h2>{row.name}</h2>
            {[
              ...new Set(
                inventory
                  .find((g) => g.key === row.key)
                  ?.findings.map((f) => f.platform + " · " + f.kind),
              ),
            ].map((label) => (
              <small key={label}>Catalog review · {label}</small>
            ))}
            <p>
              Compare listings by name. Builds may differ. Installation requires
              a verified package.
            </p>
            {[server, ...privateServers.filter((s) => s !== server)].map(
              (s) => {
                const entries = row.entries.filter((e) => e.server === s);
                return (
                  <div key={s} className="policy">
                    <div className="line">
                      <b>{s}</b>
                      <a target="_blank" rel="noreferrer" href={sources[s]}>
                        Policy ↗
                      </a>
                      {entries.some((e) => e.kind) && (
                        <a
                          target="_blank"
                          rel="noreferrer"
                          href={lists[3].source}
                        >
                          Launcher ↗
                        </a>
                      )}
                    </div>
                    {entries.length ? (
                      entries.map((e, i) => <EvidenceRow key={i} e={e} />)
                    ) : (
                      <small>
                        Unlisted under this name ·{" "}
                        {s === "Unbound XI"
                          ? "Verify with server staff"
                          : "Unlisted tools are prohibited"}
                      </small>
                    )}
                  </div>
                );
              },
            )}
            <small>
              Only the platforms shown are covered. No VanaCore or Retail
              approval is inferred.
            </small>
          </aside>
        )}
      </section>
    </main>
  );
}
