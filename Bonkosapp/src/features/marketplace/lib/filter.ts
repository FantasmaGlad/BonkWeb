import { summaryOf } from "../../../shared/catalog/summary";
import type { CatalogFamily, CatalogImage } from "../../../types/catalog";
import type { CatalogFilter, SystemSummary } from "../../../types/system";

const fold = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

const wordsOf = (query: string): string[] => fold(query).split(/\s+/).filter(Boolean);

export const NO_FILTER: CatalogFilter = {
  query: "",
  category: "all",
  base: "",
  arch: "",
  desktop: "",
};

const FILTER_KEYS = Object.keys(NO_FILTER) as (keyof CatalogFilter)[];

export const CHOICES = ["category", "arch", "desktop", "base"] as const;

export type Choice = (typeof CHOICES)[number];

export const isChosen = (filter: CatalogFilter, choice: Choice): boolean =>
  filter[choice] !== NO_FILTER[choice];

export const sameFilter = (a: CatalogFilter, b: CatalogFilter): boolean =>
  FILTER_KEYS.every((key) => a[key] === b[key]);

export const isFiltered = (filter: CatalogFilter): boolean =>
  Boolean(filter.query) || CHOICES.some((choice) => isChosen(filter, choice));

export type Describe = (family: CatalogFamily) => string;

type Match = { family: CatalogFamily; images: CatalogImage[] };

const imageFits = (image: CatalogImage, filter: CatalogFilter): boolean =>
  (!filter.arch || image.arch === filter.arch) &&
  (!filter.desktop || image.desktop === filter.desktop);

const familyFits = (family: CatalogFamily, filter: CatalogFilter): boolean =>
  (!isChosen(filter, "category") || Boolean(family.uses?.includes(filter.category))) &&
  (!filter.base || family.category === filter.base);

const saidOf = (image: CatalogImage): string =>
  [image.name, image.version, image.edition ?? "", image.channel === "lts" ? "lts" : ""].join(" ");

const named = (words: readonly string[], text: string, arch: string): boolean => {
  const haystack = fold(text);
  return words.every((word) => haystack.includes(word) || arch.startsWith(word));
};

const nothing: Describe = () => "";

export const matching = (
  systems: readonly SystemSummary[],
  filter: CatalogFilter,
  describe: Describe = nothing,
): Match[] => {
  const words = wordsOf(filter.query);
  return systems.flatMap(({ family, images }) => {
    if (!familyFits(family, filter)) {
      return [];
    }
    const text = [family.id, family.name, describe(family)].join(" ");
    const kept = images.filter(
      (image) =>
        imageFits(image, filter) &&
        (!words.length || named(words, `${text} ${saidOf(image)}`, image.arch)),
    );
    return kept.length ? [{ family, images: kept }] : [];
  });
};

const relevance = ({ id, name }: CatalogFamily, query: string): number => {
  const said = fold(name);
  const levels = [said === query || id === query, said.startsWith(query), said.includes(query)];
  const level = levels.indexOf(true);
  return level < 0 ? levels.length : level;
};

export const filterSystems = (
  systems: readonly SystemSummary[],
  filter: CatalogFilter,
  describe?: Describe,
): SystemSummary[] => {
  const query = wordsOf(filter.query).join(" ");
  return matching(systems, filter, describe)
    .flatMap(({ family, images }) => summaryOf(family, images) ?? [])
    .sort((a, b) => relevance(a.family, query) - relevance(b.family, query));
};

export const PARAMS = {
  query: "q",
  category: "category",
  base: "base",
  arch: "arch",
  desktop: "desktop",
  system: "system",
  image: "image",
} as const satisfies Record<keyof CatalogFilter | "system" | "image", string>;

export const filterFromParams = (params: URLSearchParams): CatalogFilter =>
  Object.fromEntries(
    FILTER_KEYS.map((key) => [key, params.get(PARAMS[key]) || NO_FILTER[key]]),
  ) as CatalogFilter;

export const paramsOfFilter = (filter: CatalogFilter): Record<string, string | undefined> =>
  Object.fromEntries(
    FILTER_KEYS.map((key) => [
      PARAMS[key],
      filter[key] === NO_FILTER[key] ? undefined : filter[key],
    ]),
  );
