import { useLanguage } from "../../../i18n/I18nProvider";
import { said } from "../../../i18n/language";
import { InlineText } from "../../../shared/components/InlineText";
import type { CommandRow } from "../../../types/command";
import styles from "./OptionRows.module.css";

export function OptionRows({ rows }: { rows: readonly CommandRow[] }) {
  const language = useLanguage();
  return (
    <dl className={styles.rows}>
      {rows.map((row) => (
        <div key={row.flag}>
          <dt>
            <code>{row.flag}</code>
          </dt>
          <dd>
            <InlineText text={said(row.text, language)} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
