import { contextBridge, ipcRenderer } from "electron";
import type { Command } from "../core/client.ts";
contextBridge.exposeInMainWorld("atlas", (cmd: Command) =>
  ipcRenderer.invoke("atlas", cmd),
);
