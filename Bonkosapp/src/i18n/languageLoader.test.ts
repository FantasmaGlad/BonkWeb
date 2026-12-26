import { beforeEach, describe, expect, it, vi } from "vitest";
import { GUIDE_TEXTS, SYSTEM_TEXTS } from "../test/app";
import type { Language } from "./language";

beforeEach(() => {
  vi.resetModules();
});

describe.each([
  {
    folder: "./systems/pages",
    name: "systemPages",
    texts: SYSTEM_TEXTS.fr as object,
    loader: async () => (await import("./systemPages")).loadSystemPages as Loader,
  },
  {
    folder: "./guides",
    name: "guidePages",
    texts: GUIDE_TEXTS.fr as object,
    loader: async () => (await import("./guidePages")).loadGuidePages as Loader,
  },
])("$name", ({ folder, name, texts, loader }) => {
  it("asks again for texts that could not be loaded", async () => {
    const load = await loader();
    vi.doMock(`${folder}/fr`, () => {
      throw new Error("offline");
    });
    await expect(load("fr")).rejects.toThrow();
    vi.doUnmock(`${folder}/fr`);
    expect(await load("fr")).toEqual(texts);
  });

  it("gives the texts at once when they are already loaded", async () => {
    const load = await loader();
    const loaded = await load("fr");
    expect(load("fr")).toBe(loaded);
  });

  it("isolates the Latin terms of the Arabic texts", async () => {
    vi.doMock(`${folder}/ar`, () => ({ [`${name}Ar`]: { text: "ملف .deb" } }));
    const loaded = await (await loader())("ar");
    vi.doUnmock(`${folder}/ar`);
    expect(loaded).toEqual({ text: "ملف \u2066.deb\u2069" });
  });
});

type Loader = (language: Language) => object | Promise<object>;
