import { app, type BrowserWindow } from "electron";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

export async function smoke(win: BrowserWindow) {
  // Require the real preload bridge and SQLite-backed demo, never the browser fallback.
  for (let attempt = 0; attempt < 80; attempt++) {
    const ready = await win.webContents.executeJavaScript(`
 typeof window.atlas === 'function' &&
 document.querySelectorAll('.policies button.item').length > 250 &&
 document.body.innerText.includes('Horizon XI')
 `);
    if (ready) {
      await delay(300);
      await win.webContents.executeJavaScript(
        "document.querySelector('#review').click()",
      );
      await delay(400);
      const review = await win.webContents.executeJavaScript(`
        document.querySelectorAll('.review button.item').length >= 552 &&
        document.querySelector('.review').innerText.includes('Layout tested')
      `);
      if (!review) throw Error("Source directory failed to render");
      const image = await win.webContents.capturePage();
      if (image.isEmpty()) throw Error("Empty Windows screenshot");
      await writeFile(
        join(app.getPath("userData"), "catalog.png"),
        image.toPNG(),
      );
      await win.webContents.executeJavaScript(
        "document.querySelector('#open-catalog').click()",
      );
      await delay(300);
      const demo = await win.webContents.executeJavaScript(`
        document.body.innerText.includes('Desktop demo') &&
        document.body.innerText.includes('Wayfinder') &&
        document.querySelectorAll('button.item').length === 7
      `);
      if (!demo) throw Error("Desktop demo failed to render");
      return;
    }
    await delay(250);
  }
  throw Error("Desktop catalog failed to render");
}
