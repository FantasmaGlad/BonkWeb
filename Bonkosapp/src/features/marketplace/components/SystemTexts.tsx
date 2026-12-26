import { InlineText } from "../../../shared/components/InlineText";
import type { SystemPageLabels, SystemPageText } from "../../../types/systemPage";
import styles from "./SystemTexts.module.css";

const SECTIONS = ["choose", "verify", "limits"] as const;

export function SystemTexts({ text, labels }: { text: SystemPageText; labels: SystemPageLabels }) {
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
