import { useCallback, useRef, useState } from "react";
import { useLanguage } from "../i18n/I18nProvider";
import { entryOf, LANGUAGES, localized } from "../i18n/language";
import { useLocation } from "../router/Router";
import { useDismiss } from "../shared/hooks/useDismiss";
import styles from "./LanguageMenu.module.css";

export function LanguageMenu() {
  const { code: current, name: shown, label } = entryOf(useLanguage());
  const { path, search, hash } = useLocation();
  const root = useRef<HTMLDetailsElement>(null);
  const button = useRef<HTMLElement>(null);
  const page = `${path}${search}`;
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === page;
  const setOpen = useCallback((next: boolean) => setOpenOn(next ? page : null), [page]);
  useDismiss(open, root, setOpen, button);
  return (
    <details
      ref={root}
      className={styles.menu}
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary ref={button} aria-label={`${label}: ${shown} (${current.toUpperCase()})`}>
        <span className={styles.name}>{shown}</span>
        <span className={styles.code}>{current.toUpperCase()}</span>
      </summary>
      <ul>
        {LANGUAGES.filter(({ code }) => code !== current).map(({ code, tag, name }) => (
          <li key={code}>
            <a
              href={`${localized(path, code)}${search}${hash}`}
              lang={tag}
              hrefLang={tag}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
