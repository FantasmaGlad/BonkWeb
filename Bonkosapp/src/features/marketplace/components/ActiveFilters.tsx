import type { MouseEvent } from "react";
import { useText } from "../../../i18n/I18nProvider";
import type { Catalog } from "../../../types/catalog";
import type { CatalogFilter } from "../../../types/system";
import { useChoiceLabel } from "../hooks/useChoiceLabel";
import { CHOICES, type Choice, isChosen, NO_FILTER } from "../lib/filter";
import { focusResults } from "../lib/reveal";
import styles from "./ActiveFilters.module.css";

const focusNext = (button: HTMLElement) => {
  const next = button.closest("li")?.nextElementSibling?.querySelector("button");
  if (next) {
    next.focus({ preventScroll: true });
  } else {
    focusResults();
  }
};

export function ActiveFilters({
  catalog,
  filter,
  onChange,
  onClear,
}: {
  catalog: Catalog;
  filter: CatalogFilter;
  onChange: (next: CatalogFilter) => void;
  onClear: () => void;
}) {
  const text = useText().market;
  const labelOf = useChoiceLabel(catalog);
  const chosen = CHOICES.filter((choice) => isChosen(filter, choice));
  if (!chosen.length) {
    return null;
  }
  const remove = (event: MouseEvent<HTMLElement>, choice: Choice) => {
    focusNext(event.currentTarget);
    onChange({ ...filter, [choice]: NO_FILTER[choice] });
  };
  return (
    <div className={styles.active}>
      <ul aria-label={text.active}>
        {chosen.map((choice) => {
          const label = labelOf(choice, filter[choice]);
          return (
            <li key={choice}>
              <button
                type="button"
                className={styles.choice}
                aria-label={text.remove(label)}
                onClick={(event) => remove(event, choice)}
              >
                {label} <span aria-hidden="true">×</span>
              </button>
            </li>
          );
        })}
      </ul>
      {chosen.length > 1 ? <ClearAll onClear={onClear} /> : null}
    </div>
  );
}

export function ClearAll({ onClear }: { onClear: () => void }) {
  return (
    <button
      type="button"
      className={styles.clear}
      onClick={() => {
        focusResults();
        onClear();
      }}
    >
      {useText().market.clear}
    </button>
  );
}
