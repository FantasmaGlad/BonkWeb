import { PUBLISHER_DRIVES } from "../../../data/systems";
import { summaryOf } from "../../../shared/catalog/summary";
import type { CatalogImage } from "../../../types/catalog";
import type { CatalogFilter, SystemSummary } from "../../../types/system";

/** Accents and case ignored, so "elementary" finds "Elementary". */
const fold = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

export const NO_FILTER: CatalogFilter = {
  query: "",
  category: "all",
  base: "",
  arch: "",
  ramMb: 0,
  driveGb: 0,
  desktop: "",
  media: "",
};

/** What a file is written to; a catalog without the field says so through `usb_boot`. */
export const mediaOf = (image: CatalogImage): string =>
  image.media ?? (image.usb_boot === false ? "optical" : "usb");

const imageFits = (image: CatalogImage, filter: CatalogFilter): boolean =>
  (!filter.arch || image.arch === filter.arch) &&
  (!filter.desktop || image.desktop === filter.desktop) &&
  (!filter.media || mediaOf(image) === filter.media) &&
  (!filter.driveGb || (image.size_bytes !== undefined && image.size_bytes <= filter.driveGb * 1e9));

export const isFiltered = (filter: CatalogFilter): boolean =>
  Object.entries(NO_FILTER).some(([key, value]) => filter[key as keyof CatalogFilter] !== value);

const familyFits = (family: SystemSummary["family"], filter: CatalogFilter): boolean =>
  (filter.category === "all" || Boolean(family.uses?.includes(filter.category))) &&
  (!filter.base || family.category === filter.base);

/** Every word of the query must appear in the family's id, name or description, or the image's name or edition. */
const named = (words: readonly string[], text: string): boolean => {
  const haystack = fold(text);
  return words.every((word) => haystack.includes(word));
};

export const filterSystems = (
  systems: readonly SystemSummary[],
  filter: CatalogFilter,
  describe: (system: string) => string = () => "",
): SystemSummary[] => {
  const words = fold(filter.query).split(/\s+/).filter(Boolean);
  return systems.flatMap((system) => {
    const { family } = system;
    if (!familyFits(family, filter)) {
      return [];
    }
    if (filter.ramMb && system.memory && system.memory.value > filter.ramMb) {
      return [];
    }
    if (filter.driveGb && (PUBLISHER_DRIVES[family.id]?.value ?? 0) > filter.driveGb) {
      return [];
    }
    const familyText = [family.id, family.name, describe(family.id)].join(" ");
    const images = system.images.filter(
      (image) =>
        imageFits(image, filter) &&
        named(words, `${familyText} ${image.name} ${image.edition ?? ""}`),
    );
    return summaryOf(family, images) ?? [];
  });
};

/** With a memory filter, systems whose publisher states no figure are set apart rather than promised to fit. */
export const splitByRam = (
  systems: readonly SystemSummary[],
  filter: CatalogFilter,
): { fitting: SystemSummary[]; unstated: SystemSummary[] } => {
  const unstated = (system: SystemSummary) => filter.ramMb > 0 && system.memory === undefined;
  return {
    fitting: systems.filter((system) => !unstated(system)),
    unstated: systems.filter(unstated),
  };
};

/** Filters live in the address: a view can be shared, reloaded and left with the back button. */
export const PARAMS = {
  query: "q",
  category: "category",
  base: "base",
  arch: "arch",
  ramMb: "ram",
  driveGb: "drive",
  desktop: "desktop",
  media: "media",
  system: "system",
  image: "image",
} as const satisfies Record<keyof CatalogFilter | "system" | "image", string>;

const FILTER_KEYS = Object.keys(NO_FILTER) as (keyof CatalogFilter)[];

export const filterFromParams = (params: URLSearchParams): CatalogFilter =>
  Object.fromEntries(
    FILTER_KEYS.map((key) => {
      const raw = params.get(PARAMS[key]);
      const empty = NO_FILTER[key];
      return [key, typeof empty === "number" ? Number(raw) || empty : raw || empty];
    }),
  ) as CatalogFilter;

export const paramsOfFilter = (filter: CatalogFilter): Record<string, string | undefined> =>
  Object.fromEntries(
    FILTER_KEYS.map((key) => [
      PARAMS[key],
      filter[key] === NO_FILTER[key] ? undefined : String(filter[key]),
    ]),
  );
