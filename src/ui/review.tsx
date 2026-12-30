import { kinds, labels } from "../review/audit.ts";
import { useState } from "react";
import { inventory, backlog, reviewCategories } from "../review/index.ts";
export function Review() {
  const [q, setQuery] = useState(""),
    [selected, select] = useState(""),
    [kind, setKind] = useState(""),
    [filter, setFilter] = useState("");
  const matches = (g: (typeof inventory)[number], status: string) =>
    status === "Needs review"
      ? g.leads.some((c) => c.category !== "Documentation")
      : g.status === status || g.leads.some((c) => c.category === status);
  const results = inventory.filter(
    (g) =>
      (!kind ||
        g.findings.some((f) =>
          kind === "Flagged" ? f.flags.length > 0 : kind === f.kind,
        )) &&
      (!filter ||
        matches(g, filter) ||
        (filter === "Original backlog" && !g.links.length)) &&
      g.name.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const row = results.find((g) => g.key === selected) ?? results[0];
  return (
    <main className="policies review">
      <div className="heading">
        <h1>Addon catalog</h1>
        <small>Source review · {inventory.length} names</small>
      </div>
      <p>
        Server listings identify names. Layout tests verify files in a temporary
        folder. Game compatibility and exact server builds still need review.
      </p>
      <section>
        <article>
          <div className="line">
            <input
              type="search"
              placeholder="Search addons and plugins"
              aria-label="Search addons and plugins"
              value={q}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="line">
            <select
              aria-label="Source status"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="">All names ({inventory.length})</option>
              <option value="Original backlog">
                Original backlog ({backlog.length})
              </option>
              {[
                "Needs review",
                "Layout tested",
                ...reviewCategories,
                "Docs only",
                "No source",
                "Server link",
              ].map((status) => (
                <option key={status} value={status}>
                  {status} ({inventory.filter((g) => matches(g, status)).length}
                  )
                </option>
              ))}
            </select>
          </div>
          <select
            aria-label="Package type or flags"
            value={kind}
            onChange={(e) => setKind(e.target.value)}
          >
            <option value="">All package types</option>
            {[...kinds, "Flagged"].map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
          <h4>{results.length} MATCHES</h4>
          <div className="results" key={kind + filter + q}>
            {results.map((g) => (
              <button
                className="item"
                key={g.key}
                aria-pressed={g === row}
                onClick={() => select(g.key)}
              >
                <div>
                  <b>{g.name}</b>
                  <small>
                    {[...new Set(g.findings.map((e) => e.kind))].join(" · ")}
                  </small>
                </div>
                <small>
                  {g.status}
                  {g.findings.some((f) => f.flags.length > 0) ? " · ⚑" : ""}
                </small>
              </button>
            ))}
            {!row && <p>No matches. Try All names or clear the search.</p>}
          </div>
        </article>
        {row && (
          <aside>
            <h2>{row.name}</h2>
            {row.findings.map((f, i) => (
              <div key={i} className="evidence">
                <b>
                  {f.platform} · {f.kind}
                </b>
                <small>
                  {f.tested ? "Layout tested" : "Candidate"} ·{" "}
                  {f.entry ?? "Entry unconfirmed"}
                </small>
                {f.url && (
                  <a href={f.url} target="_blank" rel="noreferrer">
                    {f.repo ?? "Reference"} ↗
                  </a>
                )}
                {f.flags.length > 0 && (
                  <p className="notice">Review · {f.flags.join(" · ")}</p>
                )}
                {f.dependencies && Object.keys(f.dependencies).length ? (
                  <details>
                    <summary>Dependency details</summary>
                    {Object.entries(f.dependencies).map(([k, v]) => (
                      <p key={k}>
                        {labels[k as keyof typeof labels]}
                        <small>{v.join(", ")}</small>
                      </p>
                    ))}
                  </details>
                ) : (
                  <small>
                    {f.dependencies
                      ? "No literal imports detected"
                      : "Dependencies unverified"}
                  </small>
                )}
              </div>
            ))}
            {row.leads.map((c) => (
              <div className="evidence" key={c.url + c.platform}>
                <b>
                  {c.platform} ·{" "}
                  {c.category === "Documentation"
                    ? "Docs only"
                    : c.category === "Review"
                      ? "Needs review"
                      : c.category + " · Needs review"}
                </b>
                <p>{c.reason}</p>
                <a href={c.url} target="_blank" rel="noreferrer">
                  {c.url.split("/").slice(3, 5).join("/")} ↗
                </a>
              </div>
            ))}
            {row.recipes.map(({ pkg, version: v, addon }) => (
              <div key={pkg.id} className="evidence">
                <b>{pkg.origin} · Layout tested</b>
                <p>
                  {addon.author} · {v.version}
                </p>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href={
                    v.ref.type === "commit"
                      ? addon.repo +
                        "/tree/" +
                        v.ref.sha +
                        "/" +
                        pkg.path.split("/").slice(1).join("/")
                      : addon.repo +
                        "/releases/tag/" +
                        encodeURIComponent(v.ref.tag)
                  }
                >
                  {addon.repo.slice(19)} ↗
                </a>
                <small>{v.url.split("/").at(-1)}</small>
                <details>
                  <summary>
                    Inspect recipe · {v.recipe.files.length} files
                  </summary>
                  <p>
                    Archive folder
                    <br />
                    {v.recipe.root ?? "ZIP root"}
                  </p>
                  <p>
                    Target
                    <br />
                    {pkg.kind === "plugin"
                      ? "plugins/"
                      : "addons/" + v.recipe.destination + "/"}
                  </p>
                  <p>
                    SHA-256
                    <br />
                    {v.sha256}
                  </p>
                  {v.recipe.files.map((f) => (
                    <small key={f.from}>
                      {f.to}
                      {f.config ? " · preserve" : ""}
                    </small>
                  ))}
                </details>
              </div>
            ))}
            {row.unresolved.length > 0 && (
              <p className="notice">
                No tested recipe or original package link for{" "}
                {row.unresolved.join(", ")}. Check whether this ships with the
                launcher or uses another name.
              </p>
            )}
            <h4>SERVER LISTINGS</h4>
            {row.entries.map((e, i) => (
              <div className="evidence" key={i}>
                <a href={e.source} target="_blank" rel="noreferrer">
                  {e.server} ↗
                </a>{" "}
                · {e.platform} · {e.status}
                {e.condition && <p className="notice">{e.condition}</p>}
                {e.note && <small>{e.note}</small>}
                {e.link && (
                  <div>
                    <a href={e.link} target="_blank" rel="noreferrer">
                      {e.link.replace("https://", "")} ↗
                    </a>
                  </div>
                )}
              </div>
            ))}
            <p>
              Read-only. A matching name does not certify a repository, fork or
              release.
            </p>
          </aside>
        )}
      </section>
    </main>
  );
}
