import {
  BURN_COMMAND,
  catalogLine,
  DISK_PLACEHOLDER,
  DRIVE_PLACEHOLDER,
  VAULT_ADD_COMMAND,
  WRITE_COMMAND,
} from "../../../data/commands";
import { type BootRoute, bootRoute } from "../../../shared/catalog/boot";
import type { CatalogImage } from "../../../types/catalog";

const COMMANDS: Record<BootRoute, { command: string; target: string }> = {
  drive: { command: WRITE_COMMAND, target: DISK_PLACEHOLDER },
  hybrid: { command: WRITE_COMMAND, target: DISK_PLACEHOLDER },
  vault: { command: VAULT_ADD_COMMAND, target: DISK_PLACEHOLDER },
  disc: { command: BURN_COMMAND, target: DRIVE_PLACEHOLDER },
};

export const targetPlaceholder = (image: CatalogImage): string => COMMANDS[bootRoute(image)].target;

export const imageCommand = (image: CatalogImage): string | undefined => {
  const { command, target } = COMMANDS[bootRoute(image)];
  return image.url ? catalogLine(command, target, image.id) : undefined;
};
