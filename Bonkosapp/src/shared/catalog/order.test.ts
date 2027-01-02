import { expect, it } from "vitest";
import { SYSTEM_PAGES } from "../../data/systemPages";
import { CATALOG, image } from "../../test/fixtures";
import { isArchived } from "./order";
import { summarize } from "./summary";

const family = (id: string, name: string) => ({ id, name, icon: "" });

it("puts the systems with a page first, in the order of their table, then the others by name", () => {
  const others = [family("void", "Void"), family("elive", "Élive"), family("gentoo", "Gentoo")];
  const pages = SYSTEM_PAGES.map(({ id, name }) => family(id, name)).reverse();
  const families = [...others, ...pages];
  const systems = summarize({ families, images: families.map(({ id }) => image(id, id, "1")) });
  expect(systems.map((system) => system.family.id)).toEqual([
    ...SYSTEM_PAGES.map(({ id }) => id),
    "elive",
    "gentoo",
    "void",
  ]);
  expect(systems[0]?.family.id).toBe("ubuntu");
});

it("archives a system when none of its images is supported, whatever its age", () => {
  const channels = (...given: ("stable" | "lts" | "end_of_life" | "archive")[]) =>
    summarize({
      families: [family("old", "Old")],
      images: given.map((channel, index) =>
        image(`old-${index}`, "old", "1", { channel, released: "2001-01-01" }),
      ),
    }).some(isArchived);
  expect(channels("archive")).toBe(true);
  expect(channels("end_of_life", "archive")).toBe(true);
  expect(channels("end_of_life", "stable")).toBe(false);
  expect(channels("lts")).toBe(false);
  expect(summarize(CATALOG).filter(isArchived)).toEqual([]);
});
