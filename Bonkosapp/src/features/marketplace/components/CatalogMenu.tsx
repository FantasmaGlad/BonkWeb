import { type ReactNode, type Ref, useId } from "react";
import { flushSync } from "react-dom";
import { useText } from "../../../i18n/I18nProvider";
import { figuresOf } from "../../../shared/catalog/summary";
import { buttonClass } from "../../../shared/components/button";
import type { Catalog } from "../../../types/catalog";
import type { CatalogFilter } from "../../../types/system";
import type { CatalogStore } from "../hooks/useCatalogFilter";
import { useMenu } from "../hooks/useMenu";
import { isFiltered } from "../lib/filter";
import { focusResults, RESULTS_ID, SYSTEMS_ID, showFirstSystems } from "../lib/reveal";
import { ActiveFilters } from "./ActiveFilters";
import styles from "./CatalogMenu.module.css";
import { MenuPanel } from "./MenuPanel";

export function CatalogMenu({
  catalog,
  store,
  children,
}: {
  catalog: Catalog;
  store: CatalogStore;
  children: ReactNode;
}) {
  const menu = useMenu();
  const choose = (next: CatalogFilter) => {
    flushSync(() => store.choose(next));
    showFirstSystems();
  };
  const fromDrawer = (next: CatalogFilter) => {
    choose(next);
    menu.close();
    focusResults();
  };
  return (
    <>
      <div className={styles.bar}>
        <Toggle menu={menu} />
        <Count store={store} />
      </div>
      <ActiveFilters catalog={catalog} filter={store.filter} onChange={choose} />
      <div className={styles.layout}>
        <Column folded={!menu.column || menu.open}>
          <MenuPanel catalog={catalog} store={store} onCategory={choose} onList={choose} />
        </Column>
        <div id={SYSTEMS_ID} className={styles.systems} tabIndex={-1}>
          {children}
        </div>
      </div>
      <Drawer
        ref={menu.drawer}
        open={menu.open}
        found={store.systems.length}
        onDismiss={menu.close}
        onClosed={menu.closed}
      >
        <MenuPanel catalog={catalog} store={store} onCategory={fromDrawer} onList={choose} />
      </Drawer>
    </>
  );
}

function Toggle({ menu }: { menu: ReturnType<typeof useMenu> }) {
  const text = useText().market;
  const unfolded = menu.wide && menu.column;
  return (
    <button
      type="button"
      className={`scripted steady ${buttonClass("secondary")}`}
      aria-expanded={menu.wide ? menu.column : undefined}
      aria-haspopup={menu.wide ? undefined : "dialog"}
      data-other={unfolded ? text.menuOpen : text.menuHide}
      onClick={menu.toggle}
    >
      {unfolded ? text.menuHide : text.menuOpen}
    </button>
  );
}

function Count({ store }: { store: CatalogStore }) {
  const { market, common } = useText();
  const { systems, images } = figuresOf(store.systems);
  return (
    <p id={RESULTS_ID} tabIndex={-1} aria-live="polite">
      {isFiltered(store.filter) ? market.results(systems) : common.stats(systems, images)}
    </p>
  );
}

function Column({ folded, children }: { folded: boolean; children: ReactNode }) {
  const text = useText().market;
  const title = useId();
  return (
    <aside className={`scripted ${styles.column}`} aria-labelledby={title} hidden={folded}>
      <a className={styles.skip} href={`#${SYSTEMS_ID}`}>
        {text.menuSkip}
      </a>
      <h2 id={title} className="visually-hidden">
        {text.menuOpen}
      </h2>
      {children}
    </aside>
  );
}

function Drawer({
  ref,
  open,
  found,
  onDismiss,
  onClosed,
  children,
}: {
  ref: Ref<HTMLDialogElement>;
  open: boolean;
  found: number;
  onDismiss: () => void;
  onClosed: () => void;
  children: ReactNode;
}) {
  const text = useText().market;
  const title = useId();
  return (
    <dialog ref={ref} className={styles.drawer} aria-labelledby={title} onClose={onClosed}>
      {open ? (
        <div className={styles.sheet}>
          <header>
            <h2 id={title}>{text.menuOpen}</h2>
            <button type="button" className={buttonClass("secondary")} onClick={onDismiss}>
              {text.menuClose}
            </button>
          </header>
          <div className={styles.choices}>{children}</div>
          <button type="button" className={buttonClass("primary")} onClick={onDismiss}>
            {text.menuShow(found)}
          </button>
        </div>
      ) : null}
    </dialog>
  );
}
