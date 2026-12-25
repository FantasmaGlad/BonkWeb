import { MIRROR, SOURCE } from "../data/links";
import { useText } from "../i18n/I18nProvider";
import { Link } from "../router/Link";
import { useLocation } from "../router/Router";
import { GitHubMark } from "../shared/components/GitHubMark";
import { GitLabMark } from "../shared/components/GitLabMark";
import styles from "./Header.module.css";
import { LanguageMenu } from "./LanguageMenu";
import { PATHS, type View, viewOf } from "./routes";

export function Header() {
  const text = useText();
  const current = viewOf(useLocation().path);
  const entry = (view: View, label: string, more?: string) => (
    <Link to={PATHS[view]} aria-current={current === view ? "page" : undefined}>
      {label}
      {more ? <span className={styles.more}>{more}</span> : null}
    </Link>
  );
  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link
          className={styles.brand}
          to={PATHS.home}
          aria-current={current === "home" ? "page" : undefined}
        >
          <img src="/logo.svg" alt="" width="36" height="36" />
          <span className={styles.name}>Bonk</span>
        </Link>
        <nav className={styles.nav} aria-label={text.nav.label}>
          {entry("marketplace", text.nav.systems)}
          {entry("docs", text.nav.docs)}
          {entry("download", text.nav.download, text.nav.downloadMore)}
          <a className={styles.mark} href={SOURCE} aria-label={text.nav.github}>
            <GitHubMark />
          </a>
          <a
            className={`${styles.mark} ${styles.mirror}`}
            href={MIRROR}
            aria-label={text.nav.gitlab}
          >
            <GitLabMark />
          </a>
          <LanguageMenu />
        </nav>
      </div>
    </header>
  );
}
