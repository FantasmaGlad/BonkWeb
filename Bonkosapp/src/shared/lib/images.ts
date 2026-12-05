import type { CatalogImage } from "../../types/catalog";
import type { Stated, SystemSummary } from "../../types/system";

/** Newest version first: 24.04.5 stays below 26.04.1 even when released later, and 9 below 10. */
export const compareVersions = (a: string, b: string): number => {
  const numbers = (version: string) => (version.match(/\d+/g) ?? []).map(Number);
  const [left, right] = [numbers(a), numbers(b)];
  for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
    const difference = (right[index] ?? 0) - (left[index] ?? 0);
    if (difference !== 0) {
      return difference;
    }
  }
  return 0;
};

export const supported = (image: CatalogImage) =>
  image.channel !== "end_of_life" && image.channel !== "archive";

/** Bonk can download and write it: a link and a file that boots from a drive, never a disc-only image. */
export const writable = (image: CatalogImage) =>
  Boolean(image.url) && image.usb_boot !== false && image.media !== "optical";

/** A variant's own figure, else the system's. */
export const memoryOf = (
  image: CatalogImage,
  family: SystemSummary["family"],
): Stated | undefined => {
  const value = image.ram_mb ?? family.ram_mb;
  const source = image.ram_mb ? image.ram_source : family.ram_source;
  return value && source ? { value, source } : undefined;
};
