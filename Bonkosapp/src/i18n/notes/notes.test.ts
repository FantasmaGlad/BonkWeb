import { expect, it } from "vitest";
import { noteOf } from "../../shared/catalog/boot";
import { CATALOG } from "../../test/fixtures";
import { fr } from "../fr";

it("translates every note of the test catalog into French", () => {
  const notes = CATALOG.images.map((image) => noteOf(image).text).filter(Boolean);
  expect(notes.length).toBeGreaterThan(0);
  expect(notes.filter((note) => !Object.hasOwn(fr.market.notes, note))).toEqual([]);
});
