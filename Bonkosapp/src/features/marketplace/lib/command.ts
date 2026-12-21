import { DISK_PLACEHOLDER, VAULT_ADD_TEMPLATE, WRITE_TEMPLATE } from "../../../data/commands";
import { type BootRoute, bootRoute } from "../../../shared/catalog/boot";
import type { CatalogImage } from "../../../types/catalog";

const TEMPLATES: Record<BootRoute, string | undefined> = {
  drive: WRITE_TEMPLATE,
  hybrid: WRITE_TEMPLATE,
  vault: VAULT_ADD_TEMPLATE,
  disc: undefined,
};

export const imageCommand = (image: CatalogImage): string | undefined =>
  image.url
    ? TEMPLATES[bootRoute(image)]?.replace("{disk}", DISK_PLACEHOLDER).replace("{image}", image.id)
    : undefined;
