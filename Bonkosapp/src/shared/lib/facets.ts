import type { Catalog, Term } from "../../types/catalog";

export const distinct = (values: string[]): string[] => [...new Set(values)].sort();

/** Desktops present in the catalog, in a stable order. */
export const desktopsOf = (catalog: Catalog): string[] =>
  distinct(catalog.images.flatMap((image) => image.desktop ?? []));

/** The bases some system rests on, in the taxonomy's order. */
export const basesOf = (catalog: Catalog, bases: readonly Term[]): Term[] =>
  bases.filter(({ id }) => catalog.families.some((family) => family.category === id));

export const architecturesOf = (catalog: Catalog): string[] =>
  distinct(catalog.images.map((image) => image.arch));
