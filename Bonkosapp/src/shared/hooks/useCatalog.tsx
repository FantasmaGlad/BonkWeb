import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { type CatalogState, readCatalog } from "../../data/catalogService";

const UNREAD: CatalogState = { catalog: null, failed: false };

const CatalogContext = createContext(UNREAD);

export function CatalogProvider({
  given,
  children,
}: {
  given?: CatalogState | undefined;
  children: ReactNode;
}) {
  const [state, setState] = useState(given ?? UNREAD);

  useEffect(() => {
    if (given) {
      return;
    }
    let current = true;
    readCatalog().then((read) => current && setState(read));
    return () => {
      current = false;
    };
  }, [given]);

  return <CatalogContext.Provider value={state}>{children}</CatalogContext.Provider>;
}

export const useCatalog = (): CatalogState => useContext(CatalogContext);
