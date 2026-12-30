# VanaAtlas

Windows-first FFXI addon and plugin manager for Windower, Ashita v4 and VanaCore. The server directory uses published policy lists. The installation demo uses generated examples. See the [architecture and catalog contract](docs/architecture.md).

## Try the catalog

Use Node 24 and pnpm 11. From the project directory run

```sh
pnpm install --frozen-lockfile
pnpm preview
```

Open `dist/index.html` in Firefox or another browser. This preview runs directly from disk. Open **Install demo**, choose VanaCore, select Satchel, add a demo location and install 1.1.0. Switch to 1.2.0 and install again, then roll back. Create a profile and save the package. Reload to reset. The browser simulates these actions in memory.

## Server approvals

Search the bundled [Horizon XI](https://horizonxi.com/addons), [Phoenix XI](https://phoenix-xi.com/approved-addons) and [Unbound XI](https://wiki.unboundxi.net/wiki/Approved_Add-ons) lists, including [Unbound launcher entries](https://wiki.unboundxi.net/wiki/Add-ons_and_Plugins). The default filter includes conditional approvals. Select a name to see all published variants and restrictions across the three servers. Platform filters narrow the name list, while details show all platforms for comparison.

The snapshot date appears above the list. Check the linked rules before use. Refresh in the installation catalog does not update this bundled directory. Names and repository links alone cannot establish which releases or forks are allowed. This directory does not download or install packages.

## Windows desktop

Run `pnpm start` on Windows. The first launch may download Electron. With no configuration the desktop app writes generated text fixtures under its own user data directory. It uses real SQLite storage, ZIP extraction, updates, rollback and uninstall. Demo plugins contain no executable code.

For a development catalog, set `VANAATLAS_CATALOG_URL` to a trusted HTTPS endpoint returning [schema 1](src/core/catalog.ts) before launch. The desktop app uses a separate SQLite database for this mode. Choose an existing test directory named `addons` or `plugins` for each location. Use disposable folders until Windows and in-game validation are complete. Catalog metadata controls downloads and file mappings. Review the source before installing any code.

The installer keeps package approvals Unlisted until a reviewed listing is matched to an exact package. Server selection changes policy context and saved locations. Profiles are local. Hosted publication, Discord submissions, owner review endpoints, scheduled GitHub polling, verified real listings and a packaged Windows release are still pending.

## Verify changes

Run `pnpm check`, `pnpm test` and `pnpm build` before pushing. The tests use temporary directories and mock HTTPS. No game, Docker, hosted database or API credentials are required.

## Windows builds from Linux

[Windows Actions](https://github.com/luxcodes/VanaAtlas/actions/workflows/windows.yml) checks code pushes and pull requests targeting main. To build the latest main manually from this checkout, run

```sh
gh workflow run windows.yml --ref main
gh run list --workflow windows.yml --limit 3
```

Use the run ID from the list in place of RUN_ID.

```sh
gh run watch RUN_ID --exit-status
gh run download RUN_ID -n Windows-preview -D out/preview
gh run download RUN_ID -n VanaAtlas-win-x64 -D out/windows
```

The Windows x64 job runs type checks and tests, packages Electron, starts the executable in an isolated profile and captures server approvals and checks for the desktop demo catalog. Artifacts expire after seven days. Pull requests upload only the screenshot. For manual and main builds, extract the entire unsigned development build on Windows and run VanaAtlas.exe with its supporting files alongside it. No game installation is needed for the smoke test.

## Package review

**Addon catalog** shows real names, per-platform repository leads and trial results. **Needs review** includes mixed cases where another platform has a tested layout. **Server link** records a published URL, without validating its contents. The [review queue](docs/package-review.md) lists unresolved names, candidate forks and tested mappings. Run `node scripts/review-report.mjs` to regenerate it.

**Install demo** stays separate because it writes synthetic files. The reviewed archives are metadata only and do not feed the live installer. A verified layout does not establish in-game functionality, script safety or approval for an exact release.

To repeat real ZIP trials use `pnpm verify:recipes out/archives` or `gh workflow run windows.yml -f verify_recipes=true`. The optional check downloads each pinned ZIP once, verifies SHA-256, installs into temporary directories, checks file hashes, edits configuration fixtures, reinstalls and uninstalls. It never executes the downloaded code. Local archives are reused by hash. Ordinary CI uses offline tests to avoid redundant downloads.

The first batch uses Windower’s live branch pinned to a commit and Ashita’s main commit because the checked release had no attached ZIP. Dedicated projects use release assets where available. Review exact build variants, external libraries, licenses and config flags before promotion.

Review filters distinguish **Legacy** Ashita matches, **Native** dependencies, **Standalone** tools and **Documentation** references. **Docs only** means there is a reference but no package lead. **Needs review** also includes unresolved candidates for names with a different tested platform. The report counts each name once. Run `node scripts/review-report.mjs` after changing a trial or candidate.

### Package types and dependencies

The Addon catalog includes a package type filter and a Flagged view. See the [dependency review](docs/dependency-review.md) for all names and the [package review](docs/package-review.md) for the original source backlog. A Lua entry can depend on DLLs. Native files require confirmation even in an addon. The installer only copies explicitly mapped files. It does not fetch missing dependencies or install review candidates.

Keep untested source observations in `src/review/source-audit.json` with the Git tree revision, source folder and any doubts. For pinned recipes, regenerate import metadata offline with `python3 scripts/scan-dependencies.py out/archives` after the ZIP trials (Python 3.10+ and GNU objdump). Run `node scripts/review-report.mjs` to rebuild both reports. Reuse the ignored ZIP cache to save downloads when checking the same revisions.
