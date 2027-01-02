import { type RefObject, useEffect, useRef } from "react";
import { addStep, onStep } from "../../../router/step";

export function useBackCloses(dialog: RefObject<HTMLDialogElement | null>) {
  const leaving = useRef(false);

  useEffect(() => {
    const onBack = () => {
      const own = leaving.current;
      leaving.current = false;
      if (!dialog.current?.open) {
        return;
      }
      if (own) {
        addStep();
      } else {
        dialog.current.close();
      }
    };
    addEventListener("popstate", onBack);
    return () => removeEventListener("popstate", onBack);
  }, [dialog]);

  const leave = () => {
    if (onStep() && !leaving.current) {
      leaving.current = true;
      history.back();
    }
  };

  return { hold: addStep, leave };
}
