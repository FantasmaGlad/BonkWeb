import { useState } from "react";
import { CHANNELS, PACKAGE_MANAGERS } from "../../../data/packageManagers";
import { useLocation, useNavigate } from "../../../router/Router";
import { suggestManager } from "../../../shared/machine/suggest";
import type { Machine } from "../../../types/machine";

const named = (anchor: string) => CHANNELS.find((candidate) => candidate.anchor === anchor);

export function useInstallMethod(machine: Machine) {
  const { path, search, hash } = useLocation();
  const navigate = useNavigate();
  const fromHash = named(hash.slice(1));
  const [last, setLast] = useState(fromHash);
  if (fromHash && fromHash !== last) {
    setLast(fromHash);
  }
  const suggested = suggestManager(PACKAGE_MANAGERS, machine) ?? PACKAGE_MANAGERS[0];
  const select = (anchor: string) =>
    navigate(`${path}${search}#${anchor}`, { replace: true, scroll: false });
  return { channel: fromHash ?? last ?? suggested, select };
}
