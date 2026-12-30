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

The four server names are provisional and sample approvals are Unlisted. Server selection changes policy context and saved locations. Profiles are local. Hosted publication, Discord submissions, owner review endpoints, scheduled GitHub polling, verified real listings and a packaged Windows release are still pending.

## Verify changes

Run `pnpm check`, `pnpm test` and `pnpm build` before pushing. The tests use temporary directories and mock HTTPS. No game, Docker, hosted database or API credentials are required.
