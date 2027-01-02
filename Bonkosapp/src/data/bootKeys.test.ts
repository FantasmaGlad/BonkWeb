import { describe, expect, it } from "vitest";
import { LANGUAGES } from "../i18n/language";
import { GUIDE_TEXTS } from "../test/app";
import { BOOT_KEYS } from "./bootKeys";

const MAKERS: Record<keyof typeof BOOT_KEYS, string> = {
  acer: "acer.com",
  apple: "apple.com",
  asusLaptop: "asus.com",
  asusBoard: "asus.com",
  dell: "dell.com",
  gigabyte: "gigabyte.com",
  hp: "hp.com",
  lenovo: "lenovo.com",
  msiBoard: "msi.com",
  surface: "microsoft.com",
};

const entries = Object.entries(BOOT_KEYS).map(([id, key]) => ({ id, ...key }));

describe("keys of the boot menu", () => {
  it.each(entries)("$id comes from a page of its maker", ({ id, source }) => {
    const { protocol, hostname } = new URL(source);
    expect(protocol).toBe("https:");
    expect(`.${hostname}`.endsWith(`.${MAKERS[id as keyof typeof MAKERS]}`)).toBe(true);
  });

  it.each(LANGUAGES)("are given for each maker, with its page ($code)", ({ code }) => {
    const boot = GUIDE_TEXTS[code]["write-usb"].parts.find(({ id }) => id === "boot");
    const rows = (boot?.blocks ?? []).flatMap((block) => (block.kind === "rows" ? block.rows : []));
    for (const { id, brand, keys, source } of entries) {
      const row = rows.find(({ text }) => text.includes(`](${source})`));
      expect(row?.term, id).toContain(brand);
      const said = [...(row?.text ?? "").matchAll(/`([^`]+)`/g)].map(([, key]) => key);
      expect(said, id).toEqual(expect.arrayContaining([...keys]));
    }
  });
});
