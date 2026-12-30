import { needsNativeConfirmation } from "../core/catalog.ts";
import { sample } from "../core/sample.ts";
import type { Bridge, State } from "../core/client.ts";
export const state: State = {
  catalog: sample(),
  demo: true,
  notice: "Browser preview · Sample data only. Changes reset on reload.",
  checked: "",
  setups: [],
  profiles: [],
  installs: [],
};
export const preview: Bridge = async (c) => {
  const id = crypto.randomUUID();
  switch (c.action) {
    case "refresh":
      state.checked = new Date().toISOString();
      break;
    case "setup":
      state.setups.push({
        ...c,
        id,
        folder: "Preview / " + c.kind + "s / " + (state.setups.length + 1),
      });
      break;
    case "profile":
      state.profiles.push({ ...c, id, members: [] });
      break;
    case "toggle": {
      const p = state.profiles.find((p) => p.id === c.profile)!;
      p.members = p.members.includes(c.pkg)
        ? p.members.filter((x) => x !== c.pkg)
        : [...p.members, c.pkg];
      break;
    }
    default: {
      const old = state.installs.find(
        (i) => i.setup === c.setup && i.pkg === c.pkg,
      );
      const pkg = state.catalog.addons
        .flatMap((a) => a.packages)
        .find((p) => p.id === c.pkg)!;
      if (
        c.action !== "uninstall" &&
        needsNativeConfirmation(
          pkg.kind,
          c.action === "rollback" ? old!.previous! : pkg.versions[c.index],
        ) &&
        !confirm("Simulate installing a package with native code?")
      )
        break;
      state.installs = state.installs.filter((i) => i !== old);
      if (c.action !== "uninstall")
        state.installs.push({
          setup: c.setup,
          pkg: c.pkg,
          previous: old?.version,
          version:
            c.action === "rollback" ? old!.previous! : pkg.versions[c.index],
        });
    }
  }
  return structuredClone(state);
};
