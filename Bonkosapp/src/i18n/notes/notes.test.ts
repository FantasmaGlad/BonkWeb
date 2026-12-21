import { expect, it } from "vitest";
import { noteOf } from "../../shared/catalog/boot";
import { CATALOG } from "../../test/fixtures";
import { fr } from "../fr";

it("translates every note of the test catalog into French", () => {
  const notes = CATALOG.images.map((image) => noteOf(image).text).filter(Boolean);
  expect(notes.length).toBeGreaterThan(0);
  expect(notes.filter((note) => !Object.hasOwn(fr.market.notes, note))).toEqual([]);
});

it.each(["10", "11"])(
  "reads the note that names Windows %s PE as the Windows 11 PE image",
  (pe) => {
    const note = `Rescue environment built on Windows ${pe} PE; Bonk writes it as a Windows drive.`;
    expect(fr.market.notes[note]).toContain("bâti sur Windows 11 PE");
  },
);
