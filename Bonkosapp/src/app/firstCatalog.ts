import { type CatalogState, readCatalog } from "../data/catalogService";
import type { Route } from "./routes";

const opensOnCatalog = ({ view }: Route, search: string): boolean =>
  view === "system" || (view === "marketplace" && !search);

export const firstCatalog = async (
  route: Route,
  search: string,
): Promise<CatalogState | undefined> => (opensOnCatalog(route, search) ? readCatalog() : undefined);
