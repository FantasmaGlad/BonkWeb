import { useText } from "../../../i18n/I18nProvider";
import { useHashLookup } from "../hooks/useHashLookup";
import { isHashEntry } from "../lib/entry";
import { PARAMS } from "../lib/filter";
import type { HashAnswer as Answer } from "../lib/hash";
import styles from "./CatalogSearch.module.css";
import { EntryField } from "./EntryField";
import { HashAnswer } from "./HashAnswer";

const FIELD = "catalog-search";
const ANSWER = `${FIELD}-answer`;
const NO_ANSWER: Answer = { kind: "empty" };

export function CatalogSearch({
  query,
  onSearch,
}: {
  query: string;
  onSearch: (query: string) => void;
}) {
  const text = useText().market;
  const lookup = useHashLookup();
  const named = Boolean(query) && !lookup.shared;
  const value = named ? query : lookup.typed;
  const answer = named ? NO_ANSWER : lookup.answer;
  const enter = (entered: string) => {
    if (isHashEntry(entered)) {
      lookup.change(entered, { [PARAMS.query]: undefined });
    } else {
      lookup.forget();
      onSearch(entered.replace(/[\r\n]+/g, " "));
    }
  };
  return (
    <search className={`scripted ${styles.search}`}>
      <label htmlFor={FIELD}>{text.search}</label>
      <EntryField
        id={FIELD}
        dir={value ? "auto" : undefined}
        enterKeyHint="search"
        value={value}
        placeholder={text.searchPlaceholder}
        answer={ANSWER}
        invalid={answer.kind === "invalid"}
        onEntry={enter}
        onEnter={(field) => field.blur()}
      />
      <HashAnswer id={ANSWER} answer={answer} />
    </search>
  );
}
