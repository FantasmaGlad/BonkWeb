import { useState } from "react";
import { PACKAGE_MANAGERS } from "../../../data/packageManagers";
import { suggestManager } from "../../../shared/machine/suggest";
import type { Machine } from "../../../types/machine";

export function useInstallMethod(machine: Machine) {
  const [chosen, setChosen] = useState<string | null>(null);
  const suggested = suggestManager(PACKAGE_MANAGERS, machine) ?? PACKAGE_MANAGERS[0];
  const manager = PACKAGE_MANAGERS.find((candidate) => candidate.id === chosen) ?? suggested;
  return { manager, select: setChosen };
}
