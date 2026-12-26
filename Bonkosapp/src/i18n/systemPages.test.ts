import { beforeEach, expect, it, vi } from "vitest";
import { SYSTEM_TEXTS } from "../test/app";

const load = async (code: "fr" | "ar") => (await import("./systemPages")).loadSystemPages(code);

beforeEach(() => {
  vi.resetModules();
});

it("asks again for texts that could not be loaded", async () => {
  vi.doMock("./systems/pages/fr", () => {
    throw new Error("offline");
  });
  await expect(load("fr")).rejects.toThrow();
  vi.doUnmock("./systems/pages/fr");
  expect(await load("fr")).toEqual(SYSTEM_TEXTS.fr);
});

it("gives the texts at once when they are already loaded", async () => {
  const loading = load("fr");
  const texts = await loading;
  const { loadSystemPages } = await import("./systemPages");
  expect(loadSystemPages("fr")).toBe(texts);
});

it("isolates the Latin terms of the Arabic texts", async () => {
  vi.doMock("./systems/pages/ar", () => ({ systemPagesAr: { labels: { choose: "ملف .deb" } } }));
  const { labels } = await load("ar");
  vi.doUnmock("./systems/pages/ar");
  expect(labels.choose).toBe("ملف \u2066.deb\u2069");
});
