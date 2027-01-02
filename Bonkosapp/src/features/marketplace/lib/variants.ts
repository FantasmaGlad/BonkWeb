import { bootRoute } from "../../../shared/catalog/boot";
import { memoryOf, supported, writable } from "../../../shared/catalog/images";
import type { CatalogFamily, CatalogImage } from "../../../types/catalog";
import type { Stated } from "../../../types/system";
import { choicesFor, defaultImage, editionKey, reselect } from "./selection";

export const GROUPS = [
  "desktop",
  "unstated",
  "choice",
  "headless",
  "boards",
  "vault",
  "elsewhere",
] as const;

export type VariantGroup = (typeof GROUPS)[number];

const DESKTOP_ORDER = [
  "gnome",
  "kde",
  "cinnamon",
  "xfce",
  "mate",
  "lxqt",
  "lxde",
  "budgie",
  "unity",
  "ukui",
  "cosmic",
  "pantheon",
  "deepin",
  "enlightenment",
  "pixel",
  "i3",
  "sway",
];

const rankOf = (desktop: string | undefined): number => {
  const rank = DESKTOP_ORDER.indexOf(desktop ?? "");
  return rank < 0 ? DESKTOP_ORDER.length : rank;
};

export const byDesktop = (a: string, b: string): number => rankOf(a) - rankOf(b);

export const desktopsIn = (images: readonly CatalogImage[]): string[] => {
  const offered = new Set(images.filter(supported).map(({ desktop }) => desktop));
  return DESKTOP_ORDER.filter((desktop) => offered.has(desktop));
};

export type Variant = {
  key: string;
  group: VariantGroup;
  image: CatalogImage;
  memory: Stated | undefined;
};

export const groupOf = (image: CatalogImage): VariantGroup => {
  const route = bootRoute(image);
  if (route === "disc" || route === "vault") {
    return route === "disc" ? "elsewhere" : "vault";
  }
  if (image.media === "sd") {
    return "boards";
  }
  switch (image.desktop) {
    case undefined:
      return "unstated";
    case "none":
      return "headless";
    case "choice":
      return "choice";
    default:
      return "desktop";
  }
};

export const variantsOf = (
  family: CatalogFamily,
  images: readonly CatalogImage[],
  selected: CatalogImage,
): Variant[] => {
  const variants = choicesFor(images, selected).editions.map((first) => {
    const key = editionKey(first);
    const image =
      editionKey(selected) === key ? selected : reselect(images, selected, { edition: key });
    return { key, group: groupOf(image), image, memory: memoryOf(image, family) };
  });
  const rank = (variant: Variant) => [
    GROUPS.indexOf(variant.group),
    Number(!writable(variant.image)),
    rankOf(variant.image.desktop),
  ];
  const compare = (a: Variant, b: Variant) =>
    rank(a).reduce((order, value, index) => order || value - (rank(b)[index] ?? 0), 0);
  return variants
    .map((variant, index) => ({ variant, index }))
    .sort((a, b) => compare(a.variant, b.variant) || a.index - b.index)
    .map(({ variant }) => variant);
};

export const firstVariant = (
  family: CatalogFamily,
  images: readonly CatalogImage[],
  arch: string | undefined,
): CatalogImage | undefined => {
  const base = defaultImage(images, arch);
  if (!base) {
    return undefined;
  }
  const usable = variantsOf(family, images, base).find(
    (variant) => writable(variant.image) && supported(variant.image),
  );
  return usable?.image ?? base;
};

export const editionBeyond = (edition: string, desktop: string): string | undefined =>
  edition
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word && word !== desktop && word !== "live")
    .join(" ") || undefined;
