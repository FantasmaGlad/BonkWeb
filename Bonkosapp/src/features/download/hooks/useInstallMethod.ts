import { useState } from "react";
import { CHANNELS, PACKAGE_MANAGERS } from "../../../data/packageManagers";
import { useLocation } from "../../../router/Router";
import { suggestManager } from "../../../shared/machine/suggest";
import type { Machine } from "../../../types/machine";

const named = (anchor: string | undefined) =>
  CHANNELS.find((candidate) => candidate.anchor === anchor);

export function useInstallMethod(machine: Machine) {
  const { hash } = useLocation();
  const [chosen, setChosen] = useState<{ anchor: string; hash: string } | null>(null);
  const suggested = suggestManager(PACKAGE_MANAGERS, machine) ?? PACKAGE_MANAGERS[0];
  const channel =
    named(chosen?.hash === hash ? chosen.anchor : undefined) ?? named(hash.slice(1)) ?? suggested;
  return { channel, select: (anchor: string) => setChosen({ anchor, hash }) };
}
