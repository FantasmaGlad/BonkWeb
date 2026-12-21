import { expect, it } from "vitest";
import { image } from "../../test/fixtures";
import { bootRoute } from "./boot";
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
