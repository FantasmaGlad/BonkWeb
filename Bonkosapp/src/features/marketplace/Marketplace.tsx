import { useEffect } from "react";
import { PATHS } from "../../app/routes";
import { hasPage } from "../../data/systemPages";
import { useText } from "../../i18n/I18nProvider";
import { useSearchParams } from "../../router/Router";
import { Breadcrumb } from "../../shared/components/Breadcrumb";
import { buttonClass } from "../../shared/components/button";
import { useCatalog } from "../../shared/hooks/useCatalog";
import type { Catalog } from "../../types/catalog";
import type { SystemSummary } from "../../types/system";
import { ClearAll } from "./components/ActiveFilters";
import { CatalogMenu } from "./components/CatalogMenu";
import { CatalogSearch } from "./components/CatalogSearch";
import { FormerAddress } from "./components/FormerAddress";
import { SystemCard } from "./components/SystemCard";
import { SystemPage } from "./components/SystemPage";
import { type CatalogStore, useCatalogFilter } from "./hooks/useCatalogFilter";
import { CHOICES, isChosen, NO_FILTER, PARAMS, paramsOfFilter } from "./lib/filter";
import { focusResults } from "./lib/reveal";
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
        <p>{market.intro}</p>
      </header>
      {store.openId && !catalog && !failed ? null : (
        <CatalogSearch query={store.filter.query} onSearch={store.search} />
      )}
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

function Results({ catalog, store }: { catalog: Catalog; store: CatalogStore }) {
  const market = useText().market;
  const { current, archives } = store;
  return (
    <CatalogMenu catalog={catalog} store={store}>
      {store.openId ? (
        <p role="alert" className="notice">
          {market.unknownSystem}
        </p>
      ) : null}
      {current.length ? <Grid systems={current} store={store} /> : null}
      {archives.length ? (
        <section className={styles.archives} aria-labelledby="archives-title">
          <h2 id="archives-title">{market.archives}</h2>
          <p className="muted">{market.archivesNote}</p>
          <Grid systems={archives} store={store} />
        </section>
      ) : null}
      {store.systems.length ? null : <NoMatch store={store} />}
    </CatalogMenu>
  );
}

function NoMatch({ store }: { store: CatalogStore }) {
  const market = useText().market;
  const { filter, choose } = store;
  const crossed = filter.query && CHOICES.some((choice) => isChosen(filter, choice));
  return (
    <div className={styles.empty}>
      <p>{market.noMatch}</p>
      <ClearAll onClear={choose} />
      {crossed ? (
        <button
          type="button"
          className={buttonClass("secondary")}
          onClick={() => {
            focusResults();
            choose({ ...NO_FILTER, query: filter.query });
          }}
        >
          {market.searchAll}
        </button>
      ) : null}
    </div>
  );
}

function Grid({ systems, store }: { systems: readonly SystemSummary[]; store: CatalogStore }) {
  const params = paramsOfFilter(store.filter);
  return (
    <ul className={styles.grid}>
      {systems.map((system) => (
        <SystemCard key={system.family.id} system={system} params={params} />
      ))}
    </ul>
  );
}
