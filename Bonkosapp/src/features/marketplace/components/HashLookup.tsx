import { useText } from "../../../i18n/I18nProvider";
import { useHashLookup } from "../hooks/useHashLookup";
import { EntryField } from "./EntryField";
import { HashAnswer } from "./HashAnswer";
import styles from "./HashLookup.module.css";

const FIELD = "hash-lookup";
const HELP = `${FIELD}-help`;
const ANSWER = `${FIELD}-answer`;

export function HashLookup() {
  const text = useText().market.hash;
  const { typed, answer, change } = useHashLookup();
  return (
    <div className={`scripted ${styles.lookup}`}>
      <label htmlFor={FIELD}>{text.label}</label>
      <EntryField
        id={FIELD}
        className={styles.hash}
        dir="ltr"
        value={typed}
        answer={ANSWER}
        invalid={answer.kind === "invalid"}
        aria-describedby={HELP}
        onEntry={(entered) => change(entered)}
      />
      <p id={HELP} className="note">
        {text.help}
      </p>
      <HashAnswer id={ANSWER} answer={answer} />
    </div>
  );
}
