import { loadCatalog } from "../data/catalogService";
import type { Catalog } from "../types/catalog";
import type { Route } from "./routes";

export const FIRST_CATALOG_MS = 3000;

const opensOnCatalog = ({ view }: Route, search: string): boolean =>
  view === "system" || (view === "marketplace" && !search);

export const firstCatalog = async (route: Route, search: string): Promise<Catalog | undefined> => {
  if (!opensOnCatalog(route, search)) {
    return undefined;
  }
  const late = new Promise<undefined>((resolve) => {
    setTimeout(() => resolve(undefined), FIRST_CATALOG_MS);
  });
  return Promise.race([loadCatalog().catch(() => undefined), late]);
};
