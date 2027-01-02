import { expect, it } from "vitest";
import { summarize } from "../../../shared/catalog/summary";
import { CATALOG } from "../../../test/fixtures";
import type { CatalogFilter } from "../../../types/system";
import { countsOf } from "./counts";
import { filterSystems, NO_FILTER } from "./filter";

const ALL = summarize(CATALOG);
const counts = (filter: Partial<CatalogFilter>) => countsOf(ALL, { ...NO_FILTER, ...filter });

it("counts the systems each choice would leave", () => {
  const { category, arch, base } = counts({});
  expect(category.total).toBe(4);
  expect(Object.fromEntries(category.by)).toEqual({ office: 2, server: 1, privacy: 1, exotic: 1 });
  expect(Object.fromEntries(arch.by)).toEqual({ x86_64: 4, aarch64: 1 });
  expect(base.by.get("debian")).toBe(1);
});

it("keeps every other filter, and leaves out the one of its own group", () => {
  const { category, arch } = counts({ category: "office", arch: "aarch64" });
  expect(Object.fromEntries(category.by)).toEqual({ office: 1, server: 1 });
  expect(category.total).toBe(1);
  expect(Object.fromEntries(arch.by)).toEqual({ x86_64: 2, aarch64: 1 });
  expect(Object.fromEntries(counts({ query: "tails" }).category.by)).toEqual({ privacy: 1 });
});

it("gives the number of systems the list then shows", () => {
  for (const filter of [{}, { category: "office" }, { query: "u" }]) {
    for (const [arch, count] of counts(filter).arch.by) {
      expect(filterSystems(ALL, { ...NO_FILTER, ...filter, arch }).length).toBe(count);
    }
  }
});
