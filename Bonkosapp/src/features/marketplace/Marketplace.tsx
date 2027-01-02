import { useEffect } from "react";
import { PATHS } from "../../app/routes";
import { taxonomyOf } from "../../data/categories";
import { hasPage } from "../../data/systemPages";
import { useText } from "../../i18n/I18nProvider";
import { useSearchParams } from "../../router/Router";
import { architecturesOf, basesOf, desktopsOf } from "../../shared/catalog/facets";
import { figuresOf } from "../../shared/catalog/summary";
import { Breadcrumb } from "../../shared/components/Breadcrumb";
import { useCatalog } from "../../shared/hooks/useCatalog";
import type { Catalog } from "../../types/catalog";
import { CategoryRail } from "./components/CategoryRail";
import { FormerAddress } from "./components/FormerAddress";
import { HashLookup } from "./components/HashLookup";
import { SpecFilters } from "./components/SpecFilters";
import { SystemCard } from "./components/SystemCard";
import { SystemPage } from "./components/SystemPage";
import { useCatalogFilter } from "./hooks/useCatalogFilter";
import { isFiltered, PARAMS, paramsOfFilter, splitByRam } from "./lib/filter";
import styles from "./Marketplace.module.css";

export function Marketplace() {
  const [params] = useSearchParams();
  const system = params.get(PARAMS.system) ?? "";
  return hasPage(system) ? <FormerAddress system={system} /> : <Systems />;
}

function Systems() {
  const text = useText();
  const market = text.market;
  const { catalog, failed } = useCatalog();
  const store = useCatalogFilter(catalog);
  const opened = store.opened?.family.id;
  useEffect(() => {
    if (opened) {
      scrollTo(0, 0);
    }
  }, [opened]);
  if (catalog && store.opened) {
    return (
      <SystemPage
        key={store.openId}
        id={store.openId}
        name={store.opened.family.name}
        system={store.opened}
      />
    );
  }
  return (
    <>
      <header className={styles.head}>
        <Breadcrumb trail={[{ label: "Bonk", to: PATHS.home }, { label: text.nav.systems }]} />
        <h1>{market.title}</h1>
        <p className="lead">{market.intro}</p>
      </header>
      {store.openId && !catalog && !failed ? null : <HashLookup />}
      {failed ? (
        <p role="alert" className="notice">
          {text.common.catalogFailed}
        </p>
      ) : null}
      {catalog ? (
        <Results catalog={catalog} store={store} />
      ) : failed ? null : (
        <div className={styles.loading} aria-hidden="true" />
      )}
    </>
  );
}

type Store = ReturnType<typeof useCatalogFilter>;
type System = Store["systems"][number];

function Results({ catalog, store }: { catalog: Catalog; store: Store }) {
  const text = useText();
  const market = text.market;
  const { filter, systems } = store;
  const { fitting, unstated } = splitByRam(systems, filter);
  const shown = figuresOf(systems);
  const taxonomy = taxonomyOf(catalog);
  return (
    <>
      <Tools catalog={catalog} store={store} />
      <CategoryRail
        systems={store.all}
        uses={taxonomy.uses}
        filter={filter}
        onChange={store.setFilter}
      />
      <p className={styles.count} aria-live="polite">
        {text.common.stats(shown.systems, shown.images)}
      </p>
      {fitting.length ? <Grid systems={fitting} store={store} /> : null}
      {unstated.length ? (
        <section aria-labelledby="unstated-title">
          <h2 id="unstated-title" className={styles.group}>
            {market.ramUnstated}
          </h2>
          <Grid systems={unstated} store={store} />
        </section>
      ) : null}
      {systems.length ? null : (
        <p className={styles.empty}>
          {market.noMatch}{" "}
          {isFiltered(filter) ? (
            <button type="button" onClick={store.clear}>
              {market.clear}
            </button>
          ) : null}
        </p>
      )}
      {store.openId ? (
        <p role="alert" className="notice">
          {market.unknownSystem}
        </p>
      ) : null}
    </>
  );
}

function Tools({ catalog, store }: { catalog: Catalog; store: Store }) {
  const market = useText().market;
  const { filter } = store;
  return (
    <div className={styles.tools}>
      <label className={styles.search}>
        <span className="visually-hidden">{market.search}</span>
        <input
          type="search"
          value={filter.query}
          placeholder={market.searchPlaceholder}
          autoComplete="off"
          onChange={(event) => store.setFilter({ ...filter, query: event.target.value })}
        />
      </label>
      <SpecFilters
        bases={basesOf(catalog, taxonomyOf(catalog).bases)}
        architectures={architecturesOf(catalog)}
        desktops={desktopsOf(catalog)}
        filter={filter}
        onChange={store.setFilter}
      />
    </div>
  );
}

function Grid({ systems, store }: { systems: readonly System[]; store: Store }) {
  const params = paramsOfFilter(store.filter);
  return (
    <ul className={styles.grid}>
      {systems.map((system) => (
        <SystemCard key={system.family.id} system={system} params={params} />
      ))}
    </ul>
  );
}
