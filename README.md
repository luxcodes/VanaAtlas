# VanaAtlas

Windows-first FFXI addon and plugin manager for Windower, Ashita v4 and VanaCore. This is a development slice with generated examples. See the [architecture and catalog contract](docs/architecture.md).

## Try the catalog

Use Node 24 and pnpm 11. From the project directory run

```sh
pnpm install --frozen-lockfile
pnpm preview
```

Open `dist/index.html` in Firefox or another browser. This preview runs directly from disk. Choose VanaCore, select Satchel, add a demo location and install 1.1.0. Switch to 1.2.0 and install again, then roll back. Create a profile and save the package. Reload to reset. The browser simulates these actions in memory.

## Windows desktop

Run `pnpm start` on Windows. The first launch may download Electron. With no configuration the desktop app writes generated text fixtures under its own user data directory. It uses real SQLite storage, ZIP extraction, updates, rollback and uninstall. Demo plugins contain no executable code.

For a development catalog, set `VANAATLAS_CATALOG_URL` to a trusted HTTPS endpoint returning [schema 1](src/core/catalog.ts) before launch. The desktop app uses a separate SQLite database for this mode. Choose an existing test directory named `addons` or `plugins` for each location. Use disposable folders until Windows and in-game validation are complete. Catalog metadata controls downloads and file mappings. Review the source before installing any code.

Retail, Horizon XI, Phoenix XI and Unbound XI default to Unlisted until policy sources are verified. Server selection changes policy context and saved locations. Profiles are local. Hosted publication, Discord submissions, owner review endpoints, scheduled GitHub polling, verified real listings and a packaged Windows release are still pending.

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

The Windows x64 job runs type checks and tests, packages Electron, starts the executable in an isolated profile and checks for the desktop demo catalog before capturing a screenshot. Artifacts expire after seven days. Pull requests upload only the screenshot. For manual and main builds, extract the entire unsigned development build on Windows and run VanaAtlas.exe with its supporting files alongside it. No game installation is needed for the smoke test.
