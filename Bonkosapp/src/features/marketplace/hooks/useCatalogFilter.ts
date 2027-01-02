import { useMemo } from "react";
import { taxonomyOf, termLabel } from "../../../data/categories";
import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { useSearchParams } from "../../../router/Router";
import { isArchived } from "../../../shared/catalog/order";
import { summarize } from "../../../shared/catalog/summary";
import type { Catalog, CatalogFamily } from "../../../types/catalog";
import type { CatalogFilter } from "../../../types/system";
import { countsOf } from "../lib/counts";
import { filterFromParams, filterSystems, PARAMS, paramsOfFilter } from "../lib/filter";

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
  return {
    filter,
    systems,
    counts,
    current: systems.filter(({ family }) => !archived.has(family.id)),
    archives: systems.filter(({ family }) => archived.has(family.id)),
    openId,
    opened: all.find((system) => system.family.id === openId),
    choose: (next: CatalogFilter) => setParams(paramsOfFilter(next), { scroll: false }),
    search: (query: string) => setParams({ [PARAMS.query]: query }, { replace: true }),
  };
}

export type CatalogStore = ReturnType<typeof useCatalogFilter>;
