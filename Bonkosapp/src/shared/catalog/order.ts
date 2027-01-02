import { SYSTEM_PAGES } from "../../data/systemPages";
import type { CatalogFamily } from "../../types/catalog";
import type { SystemSummary } from "../../types/system";
import { supported } from "./images";

const RANKS: ReadonlyMap<string, number> = new Map(SYSTEM_PAGES.map(({ id }, rank) => [id, rank]));

const rankOf = ({ id }: CatalogFamily): number => RANKS.get(id) ?? RANKS.size;

export const inListOrder = (a: CatalogFamily, b: CatalogFamily): number =>
  rankOf(a) - rankOf(b) || a.name.localeCompare(b.name);

export const isArchived = ({ images }: SystemSummary): boolean => !images.some(supported);
