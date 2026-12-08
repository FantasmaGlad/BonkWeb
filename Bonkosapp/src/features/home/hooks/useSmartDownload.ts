import { useState } from "react";
import { PACKAGE_MANAGERS } from "../../../data/packageManagers";
import { APPS } from "../../../data/releases";
import { useOsDetection } from "../../../shared/hooks/useOsDetection";
import {
  nativeManagers,
  type Suggestion,
  suggestBuild,
  suggestManager,
} from "../../../shared/machine/suggest";
import type { PackageManager } from "../../../types/release";

export type DownloadChoice = Suggestion & { id: string };
export type ManagerChoice = { id: string; manager: PackageManager };

const SAVED = "bonk-download";

const CHOICES: readonly DownloadChoice[] = APPS.flatMap((platform) =>
  platform.builds.map((build) => ({ id: `${platform.id}/${build.arch}`, platform, build })),
);

const MANAGERS: readonly ManagerChoice[] = nativeManagers(PACKAGE_MANAGERS, APPS).map(
  (manager) => ({ id: `manager/${manager.id}`, manager }),
);

const saved = (): string | null => {
  try {
    return localStorage.getItem(SAVED);
  } catch {
    return null;
  }
};

const save = (id: string) => {
  try {
    localStorage.setItem(SAVED, id);
  } catch {
    // Without storage the choice lasts for this visit.
  }
};

/** The installer or the package manager for this computer; a choice made by hand wins and is kept on the device. */
export function useSmartDownload() {
  const machine = useOsDetection();
  const [chosen, setChosen] = useState(saved);
  const byHand = CHOICES.find((choice) => choice.id === chosen);
  const detected = suggestBuild(APPS, machine);
  const native = suggestManager(
    MANAGERS.map((choice) => choice.manager),
    machine,
  );
  const manager = byHand
    ? undefined
    : MANAGERS.find((choice) => choice.id === chosen || choice.manager === native);
  const suggestion: DownloadChoice | undefined =
    byHand ??
    (manager
      ? undefined
      : detected &&
        CHOICES.find((c) => c.build === detected.build && c.platform === detected.platform));
  return {
    machine,
    suggestion,
    manager,
    choices: CHOICES,
    managers: MANAGERS,
    choose: (id: string) => {
      save(id);
      setChosen(id);
    },
  };
}
