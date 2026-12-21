import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { loadCatalog } from "../../data/catalogService";
import type { Catalog } from "../../types/catalog";

type CatalogState = { catalog: Catalog | null; failed: boolean };

const CatalogContext = createContext<CatalogState>({ catalog: null, failed: false });

export function CatalogProvider({
  given,
  children,
}: {
  given?: Catalog | null | undefined;
  children: ReactNode;
}) {
  const [state, setState] = useState<CatalogState>({ catalog: given ?? null, failed: false });

  useEffect(() => {
    if (given !== undefined) {
      return;
    }
    let current = true;
    loadCatalog()
      .then((catalog) => current && setState({ catalog, failed: false }))
      .catch(() => current && setState({ catalog: null, failed: true }));
    return () => {
      current = false;
    };
  }, [given]);

  return <CatalogContext.Provider value={state}>{children}</CatalogContext.Provider>;
}

export const useCatalog = (): CatalogState => useContext(CatalogContext);
