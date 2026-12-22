import { PATHS, releasePath } from "../../app/routes";
import { HISTORY } from "../../data/history";
import { offeredFiles } from "../../data/releases";
import { useLanguage, useText } from "../../i18n/I18nProvider";
import { Link } from "../../router/Link";
import { dateLabel } from "../../shared/catalog/format";
import { Breadcrumb } from "../../shared/components/Breadcrumb";
import styles from "./Releases.module.css";

export function Releases() {
  const all = useText();
  const text = all.releases;
  const language = useLanguage();
  return (
    <div className={styles.page}>
      <Breadcrumb trail={[{ label: "Bonk", to: PATHS.home }, { label: all.nav.releases }]} />
      <h1>{text.title}</h1>
      <p className="lead">{text.intro}</p>
      <ol className={styles.versions} reversed>
        {HISTORY.map((release, index) => (
          <li key={release.tag}>
            <Link to={releasePath(release.version)}>
              <strong>{`Bonk ${release.version}`}</strong>
            </Link>
            <span>{dateLabel(release.published, language)}</span>
            <span>
              {[text.files(offeredFiles(release)), index === 0 ? text.latest : ""]
                .filter(Boolean)
                .join(", ")}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
