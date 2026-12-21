import { expect, it } from "vitest";
import { image } from "../../test/fixtures";
import type { CatalogImage } from "../../types/catalog";
import { bootRoute, noteOf } from "./boot";
import { writable } from "./images";

it.each([
  ["drive", {}],
  ["drive", { usb_boot: true, vault: true, hybrid: true }],
  ["hybrid", { usb_boot: false, media: "optical", hybrid: true }],
  ["hybrid", { usb_boot: false, media: "optical", hybrid: true, vault: true }],
  ["vault", { usb_boot: false, media: "optical", vault: true }],
  ["disc", { usb_boot: false, media: "optical" }],
  ["disc", { usb_boot: false }],
  ["disc", { media: "optical" }],
] as const)("starts from %s: %o", (route, fields) => {
  expect(bootRoute(image("a", "f", "1", fields))).toBe(route);
});

it("writes to a drive an image that needs the hybrid mode, never one that needs a vault", () => {
  const optical = { usb_boot: false, media: "optical" } as const;
  expect(writable(image("a", "f", "1", { ...optical, hybrid: true }))).toBe(true);
  expect(writable(image("a", "f", "1", { ...optical, vault: true }))).toBe(false);
});

it("keeps of a note what the route does not already say", () => {
  const optical = { usb_boot: false, media: "optical" } as const;
  const text = (fields: Partial<CatalogImage>) =>
    noteOf(image("a", "f", "1", { ...optical, ...fields }));
  const hybrid = "No USB disk boot of its own: Bonk writes it as a hybrid image.";
  expect(text({ hybrid: true, note: hybrid }).text).toBe("");
  expect(text({ hybrid: true, note: `Paid software. ${hybrid}` }).text).toBe("Paid software.");
  const vault = "No USB disk boot of its own: starts from a Bonk vault (bonk vault add).";
  expect(text({ vault: true, note: vault }).text).toBe("");
  const disc = "CD or virtual machine only: the file has no USB boot sector.";
  expect(text({ note: disc })).toEqual({ text: disc, statesRoute: true });
  expect(text({ note: "Alpha." })).toEqual({ text: "Alpha.", statesRoute: false });
});
