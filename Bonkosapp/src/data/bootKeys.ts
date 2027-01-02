export const BOOT_KEYS = {
  acer: {
    brand: "Acer",
    keys: ["F12"],
    source: "https://community.acer.com/en/en/kb/articles/12915-changing-boot-order",
  },
  apple: {
    brand: "Apple",
    keys: ["Option"],
    source: "https://support.apple.com/en-us/102603",
  },
  asusLaptop: {
    brand: "ASUS",
    keys: ["Esc"],
    source: "https://www.asus.com/support/faq/1013017/",
  },
  asusBoard: {
    brand: "ASUS",
    keys: ["F8"],
    source: "https://www.asus.com/support/faq/1046970/",
  },
  dell: {
    brand: "Dell",
    keys: ["F12"],
    source:
      "https://www.dell.com/support/kbdoc/en-us/000136959/create-a-bootable-usb-flash-drive-using-the-diskpart-utility",
  },
  gigabyte: {
    brand: "Gigabyte",
    keys: ["F12"],
    source: "https://download.gigabyte.com/FileList/Manual/mb_manual_intel700series-bios_e.pdf",
  },
  hp: {
    brand: "HP",
    keys: ["Esc", "F9"],
    source:
      "https://www.hp.com/au-en/tech-takes/software/how-to/how-to-boot-from-usb-drive-on-windows-10-pcs.html",
  },
  lenovo: {
    brand: "Lenovo",
    keys: ["F12"],
    source: "https://support.lenovo.com/us/en/solutions/ht104668",
  },
  msiBoard: {
    brand: "MSI",
    keys: ["F11"],
    source: "https://download-2.msi.com/archive/mnu_exe/mb/MAGX870TOMAHAWKWIFI_English.pdf",
  },
  surface: {
    brand: "Microsoft Surface",
    keys: [],
    source:
      "https://support.microsoft.com/en-us/surface/drivers-firmware/boot-surface-from-a-usb-device",
  },
} as const satisfies Record<string, { brand: string; keys: readonly string[]; source: string }>;

export type BootKeyId = keyof typeof BOOT_KEYS;
