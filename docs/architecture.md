# VanaAtlas design

## Boundaries

- src/core holds the versioned Zod catalog contract, moderation rules, HTTPS transport and Windows adapters. src/desktop owns native dialogs, SQLite, downloads and writes. src/ui uses a narrow preload bridge. Tests use temporary folders.
- A future Supabase service owns submissions, catalog publication and scheduled GitHub checks. No privileged credentials ship with Electron. Browsing and installing are anonymous. Profiles stay local and contain a name, setup ID and package IDs. A setup binds runtime and server to user-selected addons and plugins directories.
- The catalog contains metadata only. One trusted HTTPS endpoint returns schema 1 JSON with a revision and ETag. Clients refresh at launch and on demand, retaining the last validated response on failure.

## Catalog contract

See [catalog.ts](../src/core/catalog.ts) for field names and validation. An addon owns shared metadata, packages and at most one policy per server. A package has one origin, an explicit runtime list, a kind, a repository-relative identity path and newest-first snapshots. VanaCore sees only packages declaring VanaCore support, across all origins. No compatibility inference from origin.

The supported servers are Retail, Horizon XI, Phoenix XI and Unbound XI. Missing evidence means Unlisted. Require a source and verification date for other states. Conditional policies carry the published restriction as text visible with every version. A new release never changes policy. Initial tags are Interface, Combat, Inventory, Maps, Chat and Utility.

The worker should select the newest non-draft, non-prerelease GitHub release with the reviewed ZIP asset, recording its ID and exact tag. Never guess an asset or treat a bare tag as a release. With no suitable release, resolve main to a full commit SHA and pin its archive URL. Keep prior immutable references, notes, hashes and per-snapshot recipes. Flag changed bytes under an existing reference for review.

## Review

Normalize GitHub owner/repo and package path for duplicate checks. Flag matching names, forks and identical archives as possible mirrors. Discord-authenticated submissions start Pending. Only Approved entries publish. An owner allowlisted by Discord ID can approve, reject or request information from Pending. Authors may revise Needs information back to Pending. In the future admin endpoint, validate the session and owner ID on every action and persist the transition and audit event atomically. Verify source ownership, licensing, package type, compatibility, mappings, config flags and tags. Listing review cannot certify code safety.

## Windows installer

Adapter.validate checks a selected content folder and write access. Adapter.plan maps exact ZIP root/from to destination/to, allowing renames and explicit config flags. Addons require a dedicated folder. Plugins can target the plugins root. All three adapters share Windows rules until runtime-specific differences are verified. Release-specific layouts are data. Use separate package records if targets differ.

Verify SHA-256 before extraction. Stage selected files on the target volume, refuse collisions or changed managed code, retain configs, and restore moved files if replacement or persistence fails. SQLite stores current and previous archives per installation. Rollback uses the previous archive offline. Uninstall removes managed code only. This is exception recovery, not crash recovery. Before release add a durable recovery journal and validate junction handling and real layouts on Windows.

## Server policy snapshots

The independent directory in src/policies stores the original platform scope, source, check date, referenced URLs, and summaries of published restrictions. The Phoenix Both label expands to Ashita and Windower. Standalone tools are reference-only. A name can have conflicting platform rules or point to multiple repositories. Group case-insensitively for display and apply Horizon’s explicit ConsolidatedUI rename on Horizon only. Keep each underlying record. A missing match is Unlisted, with the server’s default rule shown separately.

To refresh, save the public Horizon addon page bundle, Phoenix approved-addons route bundle, Unbound approved table HTML and its launcher page HTML. Run the following with Python and Beautiful Soup 4, substituting the actual verification date.

```sh
python scripts/import-policies.py horizon.js phoenix.js unbound.html launcher.html YYYY-MM-DD
```

Review the current source notes, restrictions and global rules manually before accepting changes. The importer uses curated summaries and expected counts. Update these and the regression tests when lists change. Do not execute downloaded bundles or commit them. Promote listings to installable catalog packages only after checking repository paths, forks, supported runtimes, package types, pinned archives, hashes and install mappings.
