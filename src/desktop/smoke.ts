import { app, type BrowserWindow } from "electron";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

export async function smoke(win: BrowserWindow) {
  // Require the real preload bridge and SQLite-backed demo, never the browser fallback.
  for (let attempt = 0; attempt < 80; attempt++) {
    const ready = await win.webContents.executeJavaScript(`
 typeof window.atlas === 'function' &&
 document.body.innerText.includes('Desktop demo') &&
 document.body.innerText.includes('Wayfinder') &&
 document.querySelectorAll('button.item').length === 7
 `);
    if (ready) {
      await delay(300);
      const image = await win.webContents.capturePage();
      if (image.isEmpty()) throw Error("Empty Windows screenshot");
      await writeFile(
        join(app.getPath("userData"), "catalog.png"),
        image.toPNG(),
      );
      return;
    }
    await delay(250);
  }
  throw Error("Desktop catalog failed to render");
}
