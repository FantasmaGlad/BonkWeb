import { useText } from "../../../i18n/I18nProvider";
import type { GuidePart } from "../../../types/guide";
import styles from "./GuideParts.module.css";
import { GuideSection } from "./GuideSection";

export function GuideParts({
  parts,
  filmed = false,
}: {
  parts: readonly GuidePart[];
  filmed?: boolean;
}) {
  const pictured = parts.flatMap(({ blocks }) => blocks).find(({ kind }) => kind === "figure");
  return (
    <div className={styles.layout}>
      <nav className={styles.contents} aria-label={useText().docs.contents}>
        <ol>
          {parts.map(({ id, title }) => (
            <li key={id}>
              <a href={`#${id}`}>{title}</a>
            </li>
          ))}
        </ol>
      </nav>
      <div>
        {parts.map((part) => (
          <GuideSection key={part.id} guide={part} first={filmed ? undefined : pictured} />
        ))}
      </div>
    </div>
  );
}
