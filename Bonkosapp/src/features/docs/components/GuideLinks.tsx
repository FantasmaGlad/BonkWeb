import { guidePath } from "../../../app/routes";
import { GUIDE_GROUPS, type GuideGroup, type GuidePageId } from "../../../data/guidePages";
import { useText } from "../../../i18n/I18nProvider";
import { Link } from "../../../router/Link";
import styles from "./GuideLinks.module.css";

const GROUPS = Object.entries(GUIDE_GROUPS) as [GuideGroup, readonly GuidePageId[]][];

export function GuideLinks() {
  const { groups, items } = useText().docs.pages;
  return (
    <div className={styles.groups}>
      {GROUPS.map(([group, guides]) => (
        <section key={group} className={styles.group} aria-labelledby={`guides-${group}`}>
          <h2 id={`guides-${group}`}>{groups[group]}</h2>
          <ul>
            {guides.map((guide) => (
              <li key={guide}>
                <Link to={guidePath(guide)}>{items[guide].title}</Link>
                <p>{items[guide].need}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
