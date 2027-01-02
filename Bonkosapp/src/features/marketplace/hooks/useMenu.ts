import { useEffect, useRef, useState } from "react";
import { useMedia } from "../../../shared/hooks/useMedia";
import { useBackCloses } from "./useBackCloses";

const WIDE = "(min-width: 1024px)";

let unfolded = true;

export function useMenu() {
  const wide = useMedia(WIDE);
  const [column, setColumn] = useState(unfolded);
  const [open, setOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const { hold, leave } = useBackCloses(drawer);
  const close = () => drawer.current?.close();

  useEffect(() => {
    const dialog = drawer.current;
    if (!open || !dialog) {
      return;
    }
    const onVeil = (event: MouseEvent) => event.target === dialog && dialog.close();
    dialog.showModal();
    dialog.addEventListener("click", onVeil);
    return () => dialog.removeEventListener("click", onVeil);
  }, [open]);

  useEffect(() => {
    if (wide) {
      drawer.current?.close?.();
    }
  }, [wide]);

  const toggle = () => {
    if (wide) {
      unfolded = !column;
      setColumn(unfolded);
    } else {
      setOpen(true);
      hold();
    }
  };

  const closed = () => {
    setOpen(false);
    leave();
  };

  return { wide, column, open, drawer, toggle, hold, close, closed };
}
