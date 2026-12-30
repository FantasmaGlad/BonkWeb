export const GUIDE_GROUPS = {
  first: ["write-usb", "reuse-usb"],
  need: ["windows-usb-linux-mac", "bootable-usb-android", "multiboot-usb", "verify-iso"],
  scripts: ["automate"],
} as const;

export type GuideGroup = keyof typeof GUIDE_GROUPS;
export type GuidePageId = (typeof GUIDE_GROUPS)[GuideGroup][number];

export const GUIDE_PAGES: readonly GuidePageId[] = Object.values(GUIDE_GROUPS).flat();

export const FILMED_GUIDE: GuidePageId = "write-usb";

export const isGuidePage = (id: string): id is GuidePageId =>
  (GUIDE_PAGES as readonly string[]).includes(id);
