import { smoke } from "./smoke.ts";
import { app, BrowserWindow, dialog, ipcMain, shell } from "electron";
import { join } from "node:path";
import { openStore } from "./store.ts";
app.setName("VanaAtlas");
if (!app.requestSingleInstanceLock()) app.quit();
else
  app.whenReady().then(() => {
    const win = new BrowserWindow({
      title: "VanaAtlas",
      width: 1250,
      height: 950,
      minWidth: 840,
      minHeight: 630,
      autoHideMenuBar: true,
      backgroundColor: "#101923",
      webPreferences: {
        preload: join(__dirname, "preload.cjs"),
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false,
      },
    });
    const store = openStore(
      app.getPath("userData"),
      {
        async choose() {
          return (
            await dialog.showOpenDialog(win, { properties: ["openDirectory"] })
          ).filePaths[0];
        },
        async confirm(detail) {
          return (
            (
              await dialog.showMessageBox(win, {
                type: "warning",
                message:
                  "Native plugins can execute code. Listing review does not guarantee safety.",
                detail,
                buttons: ["Cancel", "Install plugin"],
                defaultId: 0,
                cancelId: 0,
              })
            ).response === 1
          );
        },
      },
      process.env.VANAATLAS_CATALOG_URL || undefined,
    );
    win.webContents.on("will-navigate", (e) => e.preventDefault());
    win.webContents.setWindowOpenHandler(({ url }) => {
      if (new URL(url).protocol === "https:") void shell.openExternal(url);
      return { action: "deny" };
    });
    ipcMain.handle("atlas", (event, cmd) => {
      if (event.senderFrame !== win.webContents.mainFrame)
        throw Error("Unexpected frame");
      return store.run(cmd);
    });
    app.on("will-quit", () => store.close());
    const loaded = win.loadFile(join(__dirname, "index.html"));
    if (process.argv.includes("--smoke-test")) {
      loaded
        .then(() => smoke(win))
        .then(() => app.quit())
        .catch((error) => {
          console.error(error);
          app.exit(1);
        });
    }
  });
app.on("window-all-closed", () => app.quit());
