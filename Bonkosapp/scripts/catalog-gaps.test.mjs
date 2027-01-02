import { expect, it } from "vitest";
import { CATALOG, image } from "../src/test/fixtures.ts";
import { catalogGaps } from "./catalog-gaps.mjs";

const DESCRIBED = CATALOG.families.map(({ id }) => id);

it("says nothing when each system described has an image, and each image a description", () => {
  expect(catalogGaps(CATALOG, DESCRIBED)).toEqual([]);
});

it("names a system described that has no image left, even when its family stays", () => {
  const images = CATALOG.images.filter(({ family }) => family !== "haiku");
  expect(catalogGaps({ ...CATALOG, images }, DESCRIBED)).toEqual(["haiku: described, no image"]);
  expect(catalogGaps(CATALOG, [...DESCRIBED, "gone"])).toEqual(["gone: described, no image"]);
});

it("names once a system whose images have no description", () => {
  const images = [...CATALOG.images, image("a", "new", "1"), image("b", "new", "2")];
  expect(catalogGaps({ ...CATALOG, images }, DESCRIBED)).toEqual(["new: image, no description"]);
});
