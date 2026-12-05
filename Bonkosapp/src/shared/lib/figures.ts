import type { Catalog } from "../../types/catalog";

export type CatalogFigures = { systems: number; images: number };

export const catalogFigures = (catalog: Catalog): CatalogFigures => ({
  systems: new Set(catalog.images.map((image) => image.family)).size,
  images: catalog.images.length,
});
