import { useLanguage } from "../i18n/I18nProvider";
import { entryOf, LANGUAGES, localized } from "../i18n/language";
import { useLocation } from "../router/Router";
import styles from "./LanguageMenu.module.css";

export function LanguageMenu() {
  const current = entryOf(useLanguage());
  const { path, search } = useLocation();
  return (
    <details className={styles.menu}>
      <summary aria-label={current.name}>
        <span className={styles.name}>{current.name}</span>
        <span className={styles.code}>{current.code.toUpperCase()}</span>
      </summary>
      <ul>
        {LANGUAGES.filter(({ code }) => code !== current.code).map(({ code, tag, name }) => (
          <li key={code}>
            <a href={`${localized(path, code)}${search}`} lang={tag} hrefLang={tag}>
              {name}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
