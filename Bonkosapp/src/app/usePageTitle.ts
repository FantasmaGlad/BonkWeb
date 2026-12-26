import { useEffect } from "react";
import { useText } from "../i18n/I18nProvider";
import { titleOf } from "./meta";
import type { TitledRoute } from "./routes";

export function useDocumentTitle(title: string | undefined) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);
}

export function usePageTitle(route: TitledRoute | undefined) {
  const text = useText();
  useDocumentTitle(route && titleOf(text, route));
}
