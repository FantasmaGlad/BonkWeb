import type { CatalogImage } from "../../../types/catalog";

type VersionGroup = [CatalogImage, ...CatalogImage[]];

export const byVersion = (images: readonly CatalogImage[]): VersionGroup[] => {
  const groups = new Map<string, VersionGroup>();
  for (const image of images) {
    const group = groups.get(image.version);
    if (group) {
      group.push(image);
    } else {
      groups.set(image.version, [image]);
    }
  }
  return [...groups.values()];
};

const decoded = (name: string): string => {
  try {
    return decodeURIComponent(name);
  } catch {
    return name;
  }
};

export const fileOf = (url: string): string | undefined => {
  const last = new URL(url).pathname.split("/").at(-1) ?? "";
  return last.includes(".") ? decoded(last) : undefined;
};
