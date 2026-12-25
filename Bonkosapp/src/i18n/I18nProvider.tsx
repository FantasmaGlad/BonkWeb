import { createContext, type ReactNode, useContext, useEffect } from "react";
import { useLocation } from "../router/Router";
import type { Dictionary } from "./en";
import { entryOf, type Language } from "./language";

const TextContext = createContext<Dictionary | null>(null);

export function I18nProvider({ text, children }: { text: Dictionary; children: ReactNode }) {
  const { tag, dir } = entryOf(useLanguage());

  useEffect(() => {
    document.documentElement.lang = tag;
    document.documentElement.dir = dir;
  }, [tag, dir]);

  return <TextContext.Provider value={text}>{children}</TextContext.Provider>;
}

export const useLanguage = (): Language => useLocation().language;

export const useText = (): Dictionary => {
  const text = useContext(TextContext);
  if (!text) {
    throw new Error("no dictionary around this component");
  }
  return text;
};
