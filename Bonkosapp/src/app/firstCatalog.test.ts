import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { CATALOG, serveCatalog } from "../test/fixtures";
import { FIRST_CATALOG_MS, firstCatalog } from "./firstCatalog";

const UBUNTU = { view: "system", system: "ubuntu" } as const;
const LIST = { view: "marketplace" } as const;

beforeEach(() => serveCatalog());
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("reads the catalog before the list and the page of a system", async () => {
  for (const [route, search] of [
    [UBUNTU, ""],
    [UBUNTU, "?image=u26"],
    [LIST, ""],
  ] as const) {
    expect((await firstCatalog(route, search))?.images, search).toEqual(CATALOG.images);
  }
});

it("does not wait for it on a filtered list, nor elsewhere", async () => {
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  expect(await firstCatalog(LIST, "?q=mint")).toBeUndefined();
  expect(await firstCatalog({ view: "home" }, "")).toBeUndefined();
  expect(request).not.toHaveBeenCalled();
});

it("gives up when the catalog cannot be read, or takes too long", async () => {
  vi.stubGlobal("fetch", () => Promise.reject(new Error("offline")));
  expect(await firstCatalog(LIST, "")).toBeUndefined();
  vi.useFakeTimers();
  vi.stubGlobal("fetch", () => new Promise(() => undefined));
  const waited = vi.fn();
  firstCatalog(LIST, "").then(waited);
  await vi.advanceTimersByTimeAsync(FIRST_CATALOG_MS - 1);
  expect(waited).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  expect(waited).toHaveBeenCalledWith(undefined);
});
