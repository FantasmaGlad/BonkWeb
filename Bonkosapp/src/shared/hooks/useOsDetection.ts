import { createContext, useContext, useLayoutEffect, useState } from "react";
import type { Machine } from "../../types/machine";
import { detect, isTouchOnly, readHints } from "../machine/detect";

type Hints = Awaited<ReturnType<typeof readHints>>;

const PENDING: Machine = { os: "pending" };

const read = (hints: Hints): Machine =>
  detect(navigator.userAgent, navigator.platform, hints, isTouchOnly());

export const DetectionContext = createContext(true);

export function useOsDetection(): Machine {
  const enabled = useContext(DetectionContext);
  const [machine, setMachine] = useState(PENDING);

  useLayoutEffect(() => {
    if (!enabled) {
      return;
    }
    let current = true;
    setMachine(read({}));
    readHints().then((hints) => {
      if (current) {
        setMachine(read(hints));
      }
    });
    return () => {
      current = false;
    };
  }, [enabled]);

  return machine;
}
