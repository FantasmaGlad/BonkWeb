import { useEffect } from "react";
import { useText } from "../i18n/I18nProvider";
import { titleOf } from "./meta";
import type { Route } from "./routes";

export function usePageTitle(route: Route | undefined) {
  const text = useText();
  const title = route && titleOf(text, route);
  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);
}
