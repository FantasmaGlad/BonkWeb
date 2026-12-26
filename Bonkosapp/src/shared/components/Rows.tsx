import { InlineText } from "./InlineText";
import styles from "./Rows.module.css";

export type Row = { term: string; text: string };

export function Rows({ rows }: { rows: readonly Row[] }) {
  return (
    <dl className={styles.rows}>
      {rows.map(({ term, text }) => (
        <div key={term}>
          <dt>
            <InlineText text={term} />
          </dt>
          <dd>
            <InlineText text={text} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
