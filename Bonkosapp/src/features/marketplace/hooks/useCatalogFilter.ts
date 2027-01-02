import { useMemo } from "react";
import { taxonomyOf, termLabel } from "../../../data/categories";
import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { useSearchParams } from "../../../router/Router";
import { isArchived } from "../../../shared/catalog/order";
import { summarize } from "../../../shared/catalog/summary";
import type { Catalog, CatalogFamily } from "../../../types/catalog";
import type { CatalogFilter } from "../../../types/system";
import { countsOf } from "../lib/counts";
import {
  filterFromParams,
  filterSystems,
  NO_FILTER,
  PARAMS,
  paramsOfFilter,
  sameFilter,
} from "../lib/filter";
import { useHashLookup } from "./useHashLookup";

const useDescription = (catalog: Catalog | null) => {
  const descriptions = useText().market.systems;
  const language = useLanguage();
  return useMemo(() => {
    const { uses } = taxonomyOf(catalog);
    return ({ id, uses: given = [] }: CatalogFamily) =>
      [descriptions[id] ?? "", ...given.map((use) => termLabel(uses, use, language))].join(" ");
  }, [catalog, descriptions, language]);
};

export function useCatalogFilter(catalog: Catalog | null) {
  const describe = useDescription(catalog);
  const lookup = useHashLookup();
  const [params, setParams] = useSearchParams();
  const filter = useMemo(() => filterFromParams(params), [params]);
  const all = useMemo(() => (catalog ? summarize(catalog) : []), [catalog]);
  const archived = useMemo(
    () => new Set(all.filter(isArchived).map(({ family }) => family.id)),
    [all],
  );
  const systems = useMemo(() => filterSystems(all, filter, describe), [all, filter, describe]);
  const counts = useMemo(() => countsOf(all, filter, describe), [all, filter, describe]);
  const openId = params.get(PARAMS.system) ?? "";
  const choose = (next: CatalogFilter) => {
    if (!sameFilter(next, filter)) {
      setParams(paramsOfFilter(next), { scroll: false });
    }
  };
  return {
    filter,
    lookup,
    systems,
    counts,
    current: systems.filter(({ family }) => !archived.has(family.id)),
    archives: systems.filter(({ family }) => archived.has(family.id)),
    openId,
    opened: all.find((system) => system.family.id === openId),
    choose,
    clear: () => {
      lookup.forget();
      choose(NO_FILTER);
    },
    search: (query: string) => setParams({ [PARAMS.query]: query }, { replace: true }),
  };
}

export type CatalogStore = ReturnType<typeof useCatalogFilter>;
