import type { CatalogFamily, CatalogImage } from "./catalog";

type CategoryId = string;

export type Stated = { value: number; source: string };

export type SystemSummary = {
  family: CatalogFamily;
  images: CatalogImage[];
  latest: CatalogImage;
  architectures: string[];
  memory?: Stated | undefined;
  driveGb?: number | undefined;
};

export type CatalogFilter = {
  query: string;
  category: CategoryId;
  base: string;
  arch: string;
  ramMb: number;
  driveGb: number;
  desktop: string;
  media: string;
};
