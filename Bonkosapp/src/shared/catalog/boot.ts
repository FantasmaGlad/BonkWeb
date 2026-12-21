import type { CatalogImage } from "../../types/catalog";

export type BootRoute = "drive" | "hybrid" | "vault" | "disc";

export const bootRoute = (image: CatalogImage): BootRoute => {
  if (image.usb_boot ?? image.media !== "optical") {
    return "drive";
  }
  if (image.hybrid) {
    return "hybrid";
  }
  return image.vault ? "vault" : "disc";
};
