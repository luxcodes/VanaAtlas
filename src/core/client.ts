import type { Catalog, Runtime, Server, Snapshot, Kind } from "./catalog.ts";
export type Setup = {
  id: string;
  runtime: Runtime;
  server: Server;
  folder: string;
  kind: Kind;
};
export type Profile = {
  id: string;
  name: string;
  setup: string;
  members: string[];
};
export type Installed = {
  setup: string;
  pkg: string;
  version: Snapshot;
  previous?: Snapshot;
};
export type State = {
  catalog: Catalog;
  checked: string;
  notice: string;
  demo: boolean;
  setups: Setup[];
  profiles: Profile[];
  installs: Installed[];
};
export type Command =
  | { action: "refresh" }
  | { action: "setup"; runtime: Runtime; server: Server; kind: Kind }
  | { action: "profile"; setup: string; name: string }
  | { action: "toggle"; profile: string; pkg: string }
  | {
      action: "install" | "rollback" | "uninstall";
      setup: string;
      pkg: string;
      index: number;
    };
export type Bridge = (cmd: Command) => Promise<State>;
