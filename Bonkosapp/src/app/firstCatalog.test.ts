import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { CATALOG, serveCatalog } from "../test/fixtures";
import { firstCatalog } from "./firstCatalog";

const UBUNTU = { view: "system", system: "ubuntu" } as const;
const LIST = { view: "marketplace" } as const;

beforeEach(() => serveCatalog());
afterEach(() => void vi.unstubAllGlobals());

it("reads the catalog before the list and the page of a system", async () => {
  for (const [route, search] of [
    [UBUNTU, ""],
    [UBUNTU, "?image=u26"],
    [LIST, ""],
  ] as const) {
    const read = await firstCatalog(route, search);
    expect(read?.catalog?.images, search).toEqual(CATALOG.images);
    expect(read?.failed, search).toBe(false);
  }
});

it("does not wait for it on a filtered list, nor elsewhere", async () => {
  const request = vi.fn();
  vi.stubGlobal("fetch", request);
  expect(await firstCatalog(LIST, "?q=mint")).toBeUndefined();
  expect(await firstCatalog({ view: "home" }, "")).toBeUndefined();
  expect(request).not.toHaveBeenCalled();
});

it("says that the catalog cannot be read", async () => {
  vi.stubGlobal("fetch", () => Promise.reject(new Error("offline")));
  expect(await firstCatalog(LIST, "")).toEqual({ catalog: null, failed: true });
});
