import { PATHS } from "../../app/routes";
import { useText } from "../../i18n/I18nProvider";
import { Breadcrumb } from "../../shared/components/Breadcrumb";
import { GuideSection } from "./components/GuideSection";
import styles from "./Docs.module.css";

export function Docs() {
  const all = useText();
  const text = all.docs;
  return (
    <div className={styles.page}>
      <Breadcrumb trail={[{ label: "Bonk", to: PATHS.home }, { label: all.nav.docs }]} />
      <h1>{text.title}</h1>
      <p className="lead">{text.intro}</p>
      <div className={styles.layout}>
        <nav className={styles.contents} aria-label={text.contents}>
          <ol>
            {text.guides.map((guide) => (
              <li key={guide.id}>
                <a href={`#${guide.id}`}>{guide.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          {text.guides.map((guide) => (
            <GuideSection key={guide.id} guide={guide} />
          ))}
        </div>
      </div>
    </div>
  );
}
