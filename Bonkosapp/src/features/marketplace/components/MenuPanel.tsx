import { PATHS } from "../../../app/routes";
import { taxonomyOf } from "../../../data/categories";
import { useText } from "../../../i18n/I18nProvider";
import { Link, plainClick } from "../../../router/Link";
import { architecturesOf, desktopsOf } from "../../../shared/catalog/facets";
import type { Catalog } from "../../../types/catalog";
import type { CatalogFilter } from "../../../types/system";
import type { CatalogStore } from "../hooks/useCatalogFilter";
import { useChoiceLabel } from "../hooks/useChoiceLabel";
import { type Choice, NO_FILTER, paramsOfFilter } from "../lib/filter";
import { byDesktop } from "../lib/variants";
import styles from "./MenuPanel.module.css";

type Entry = { value: string; label: string; count: number };
type Choose = (next: CatalogFilter) => void;

const useEntries = (catalog: Catalog, { filter, counts }: CatalogStore) => {
  const labelOf = useChoiceLabel(catalog);
  return (choice: Choice, values: readonly string[]): Entry[] =>
    values
      .map((value) => ({
        value,
        label: labelOf(choice, value),
        count: counts[choice].by.get(value) ?? 0,
      }))
      .filter(({ value, count }) => count > 0 || value === filter[choice]);
};

export function MenuPanel({
  catalog,
  store,
  onCategory,
  onList,
}: {
  catalog: Catalog;
  store: CatalogStore;
  onCategory: Choose;
  onList: Choose;
}) {
  const text = useText().market;
  const entries = useEntries(catalog, store);
  const { uses, bases } = taxonomyOf(catalog);
  const { filter, counts } = store;
  const all = {
    value: NO_FILTER.category,
    label: text.allCategories,
    count: counts.category.total,
  };
  const categories = entries(
    "category",
    uses.map(({ id }) => id),
  );
  const lists = [
    { choice: "arch", label: text.arch, values: architecturesOf(catalog) },
    { choice: "desktop", label: text.desktop, values: desktopsOf(catalog).sort(byDesktop) },
    { choice: "base", label: text.base, values: bases.map(({ id }) => id) },
  ] as const;
  return (
    <div className={styles.panel}>
      <Categories entries={[all, ...categories]} filter={filter} onChoose={onCategory} />
      {lists.map(({ choice, label, values }) => (
        <ChoiceList
          key={choice}
          label={label}
          value={filter[choice]}
          entries={entries(choice, values)}
          onPick={(value) => onList({ ...filter, [choice]: value })}
        />
      ))}
    </div>
  );
}

function Categories({
  entries,
  filter,
  onChoose,
}: {
  entries: readonly Entry[];
  filter: CatalogFilter;
  onChoose: Choose;
}) {
  return (
    <nav aria-label={useText().market.categoriesLabel}>
      <ul>
        {entries.map(({ value, label, count }) => (
          <li key={value}>
            <Link
              to={PATHS.marketplace}
              params={paramsOfFilter({ ...filter, category: value })}
              aria-current={filter.category === value ? "true" : undefined}
              onClick={(event) => {
                if (plainClick(event)) {
                  event.preventDefault();
                  onChoose({ ...filter, category: value });
                }
              }}
            >
              {label} <span className={styles.count}>{count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ChoiceList({
  label,
  value,
  entries,
  onPick,
}: {
  label: string;
  value: string;
  entries: readonly Entry[];
  onPick: (value: string) => void;
}) {
  return (
    <label>
      <span className="note">{label}</span>
      <select value={value} onChange={(event) => onPick(event.target.value)}>
        <option value="">{useText().market.any}</option>
        {entries.map((entry) => (
          <option key={entry.value} value={entry.value}>
            {`${entry.label} (${entry.count})`}
          </option>
        ))}
      </select>
    </label>
  );
}
