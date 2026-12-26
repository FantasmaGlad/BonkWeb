export const GUIDE_PAGES = [
  "verify-iso",
  "bootable-usb-android",
  "windows-usb-linux-mac",
  "multiboot-usb",
] as const;

export type GuidePageId = (typeof GUIDE_PAGES)[number];

export const isGuidePage = (id: string): id is GuidePageId =>
  (GUIDE_PAGES as readonly string[]).includes(id);
