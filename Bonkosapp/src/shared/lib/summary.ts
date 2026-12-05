import { PUBLISHER_DRIVES } from "../../data/systems";
import type { Catalog, CatalogImage } from "../../types/catalog";
import type { Stated, SystemSummary } from "../../types/system";
import { distinct } from "./facets";
import { driveFor } from "./format";
import { compareVersions, memoryOf, supported, writable } from "./images";

/** Within one version, the system itself before its flavours (Ubuntu before Kubuntu). */
const imagesOf = (catalog: Catalog, family: { id: string; name: string }): CatalogImage[] =>
  catalog.images
    .filter((image) => image.family === family.id)
    .sort(
      (a, b) =>
        compareVersions(a.version, b.version) ||
        Number(a.name !== family.name) - Number(b.name !== family.name) ||
        a.id.localeCompare(b.id),
    );

const leastMemory = (family: SystemSummary["family"], images: CatalogImage[]): Stated | undefined =>
  images
    .flatMap((image) => memoryOf(image, family) ?? [])
    .reduce<Stated | undefined>(
      (least, memory) => (least && least.value <= memory.value ? least : memory),
      undefined,
    );

export const summaryOf = (
  family: SystemSummary["family"],
  images: CatalogImage[],
): SystemSummary | undefined => {
  const latest =
    images.find((image) => supported(image) && writable(image)) ??
    images.find(supported) ??
    images[0];
  if (!latest) {
    return undefined;
  }
  const asked = PUBLISHER_DRIVES[family.id]?.value;
  const sizes = images.filter(supported).flatMap((image) => image.size_bytes ?? []);
  const fitting = sizes.length ? driveFor(Math.min(...sizes)) : undefined;
  const driveGb = Math.max(asked ?? 0, fitting ?? 0) || undefined;
  return {
    family,
    images,
    latest,
    architectures: distinct(images.map((image) => image.arch)),
    memory: leastMemory(family, images.filter(supported)),
    driveGb,
  };
};

export const summarize = (catalog: Catalog): SystemSummary[] =>
  catalog.families
    .flatMap((family) => summaryOf(family, imagesOf(catalog, family)) ?? [])
    .sort((a, b) => a.family.name.localeCompare(b.family.name));

export type CatalogFigures = { systems: number; images: number };

/** The counts every page states: the systems listed, and their images. */
export const figuresOf = (systems: readonly SystemSummary[]): CatalogFigures => ({
  systems: systems.length,
  images: systems.reduce((total, system) => total + system.images.length, 0),
});

/** Newest releases, one per system, so a single publisher's batch does not fill the list. */
export const recentReleases = (systems: readonly SystemSummary[], count: number): SystemSummary[] =>
  systems
    .filter((system) => supported(system.latest))
    .map((system) => ({
      ...system,
      latest: system.images
        .filter(supported)
        .reduce(
          (newest, image) => (image.released > newest.released ? image : newest),
          system.latest,
        ),
    }))
    .sort(
      (a, b) =>
        b.latest.released.localeCompare(a.latest.released) ||
        a.family.name.localeCompare(b.family.name),
    )
    .slice(0, count);
