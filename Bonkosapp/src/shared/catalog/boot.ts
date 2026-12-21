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

const DRIVE_SENTENCE = /No USB disk boot of its own: [^.]*\.\s*/;
const DISC_SENTENCE = /\bvirtual machine only\b/;

export const noteOf = (image: CatalogImage): { text: string; statesRoute: boolean } => {
  const note = image.note ?? "";
  const route = bootRoute(image);
  return {
    text: route === "hybrid" || route === "vault" ? note.replace(DRIVE_SENTENCE, "").trim() : note,
    statesRoute: route === "disc" && DISC_SENTENCE.test(note),
  };
};
