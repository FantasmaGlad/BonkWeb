import type { Catalog } from "../../types/catalog";

export const distinct = (values: string[]): string[] => [...new Set(values)].sort();

export const desktopsOf = (catalog: Catalog): string[] =>
  distinct(catalog.images.flatMap((image) => image.desktop ?? []));

export const architecturesOf = (catalog: Catalog): string[] =>
  distinct(catalog.images.map((image) => image.arch));
