import { guidePath } from "../../../app/routes";
import { GUIDE_PAGES } from "../../../data/guidePages";
import { useText } from "../../../i18n/I18nProvider";
import { Link } from "../../../router/Link";
import styles from "./GuideLinks.module.css";

export function GuideLinks() {
  const { title, items } = useText().docs.pages;
  return (
    <section className={styles.links} aria-labelledby="guide-pages">
      <h2 id="guide-pages">{title}</h2>
      <ul>
        {GUIDE_PAGES.map((guide) => (
          <li key={guide}>
            <Link to={guidePath(guide)}>{items[guide].title}</Link>
            <p>{items[guide].need}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
