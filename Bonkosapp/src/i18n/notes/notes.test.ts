import { expect, it } from "vitest";
import { noteOf } from "../../shared/catalog/boot";
import { DICTIONARIES } from "../../test/app";
import { CATALOG } from "../../test/fixtures";

const { en: _, ...translated } = DICTIONARIES;

it.each(Object.entries(translated))("translates every note of the catalog (%s)", (_code, text) => {
  const notes = CATALOG.images.map((image) => noteOf(image).text).filter(Boolean);
  expect(notes.length).toBeGreaterThan(0);
  expect(notes.filter((note) => !Object.hasOwn(text.market.notes, note))).toEqual([]);
  expect(Object.keys(text.market.notes)).toEqual(Object.keys(DICTIONARIES.fr.market.notes));
});
