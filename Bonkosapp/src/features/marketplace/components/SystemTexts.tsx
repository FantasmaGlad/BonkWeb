import { use } from "react";
import { useDocumentTitle } from "../../../app/usePageTitle";
import type { SystemPageId } from "../../../data/systemPages";
import { InlineText } from "../../../shared/components/InlineText";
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
  const { labels, systems } = texts instanceof Promise ? use(texts) : texts;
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
        </section>
      ))}
    </div>
  );
}
