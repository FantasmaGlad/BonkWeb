import { guidePath } from "../../../app/routes";
import { useDocumentTitle } from "../../../app/usePageTitle";
import type { SystemPageId } from "../../../data/systemPages";
import { useText } from "../../../i18n/I18nProvider";
import { Link } from "../../../router/Link";
import { InlineText } from "../../../shared/components/InlineText";
import { useLoaded } from "../../../shared/hooks/useLoaded";
import type { SystemPagesText } from "../../../types/systemPage";
import styles from "./SystemTexts.module.css";

const SECTIONS = ["choose", "verify", "limits"] as const;

export function SystemTexts({
  id,
  texts,
}: {
  id: SystemPageId;
  texts: SystemPagesText | Promise<SystemPagesText>;
}) {
  const { labels, systems } = useLoaded(texts);
  const guide = useText().docs.pages.items["verify-iso"];
  const text = systems[id];
  useDocumentTitle(text.title);
  return (
    <div className={styles.texts}>
      {SECTIONS.map((section) => (
        <section key={section} aria-labelledby={`${section}-title`}>
          <h2 id={`${section}-title`}>{labels[section]}</h2>
          <p>
            <InlineText text={text[section]} />
          </p>
          {section === "verify" ? (
            <p>
              <Link to={guidePath("verify-iso")}>{guide.title}</Link>
            </p>
          ) : null}
        </section>
      ))}
    </div>
  );
}
