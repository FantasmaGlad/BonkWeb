import type { LocalText } from "../i18n/language";

export type CatalogFamily = {
  id: string;
  name: string;
  icon: string;
  category?: string;
  parent?: string;
  uses?: string[];
  ram_mb?: number;
  ram_source?: string;
  not_affiliated_with?: string;
};

export type CatalogImage = {
  id: string;
  family: string;
  name: string;
  version: string;
  edition?: string;
  channel: "lts" | "stable" | "end_of_life" | "archive";
  released: string;
  arch: string;
  note?: string;
  usb_boot?: boolean;
  hybrid?: boolean;
  vault?: boolean;
  homepage: string;
  url?: string;
  sha256?: string;
  size_bytes?: number;
  official_page?: string;
  desktop?: string;
  kind?: "live" | "installer" | "netinst" | "preinstalled" | "rescue";
  media?: "usb" | "sd" | "optical";
  ram_mb?: number;
  ram_source?: string;
  status?: "online" | "stale";
  checked?: string;
};

export type Term = { id: string } & LocalText;

export type Taxonomy = { uses?: Term[]; bases?: Term[] };

export type Catalog = { families: CatalogFamily[]; images: CatalogImage[]; taxonomy?: Taxonomy };
