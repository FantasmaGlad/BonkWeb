import { expect, it, vi } from "vitest";
import { splitPath } from "../src/i18n/language.ts";
import * as entry from "../src/prerender.tsx";
import { CATALOG } from "../src/test/fixtures.ts";
import { render } from "./render.mjs";

const PATHS = [...entry.PAGES, entry.NOT_FOUND].map(({ path }) => path);
const textOf = (path) => entry.loadDictionary(splitPath(path).language);

const visit = (path) => {
  vi.stubGlobal("scrollTo", () => undefined);
  vi.stubGlobal("fetch", () => Promise.reject(new Error("no request expected")));
  history.replaceState(null, "", path);
};

const rendered = async (path, catalog) => {
  visit(path);
  const html = await render(entry, path, catalog, await textOf(path));
  return new DOMParser().parseFromString(html, "text/html");
};

const title = (page) => page.querySelector("main h1")?.textContent;

it.each(PATHS)(
  "writes %s whole without a catalog, which it does not call unreadable",
  async (path) => {
    const page = await rendered(path, null);
    expect(title(page)).toBeTruthy();
    expect(page.querySelector('[role="alert"]')).toBeNull();
  },
);

it.each(PATHS)("writes %s whole with the catalog", async (path) => {
  expect(title(await rendered(path, CATALOG))).toBeTruthy();
});

it("writes the systems of the catalog it is given", async () => {
  const page = await rendered("/images/", CATALOG);
  expect(page.querySelector("main").textContent).toContain("4 systems, 9 images");
});

it("refuses a page whose main stays empty", async () => {
  const mount = (container) => {
    container.innerHTML = "<main></main>";
    return { unmount: () => undefined };
  };
  visit("/releases/");
  const text = await textOf("/releases/");
  await expect(render({ ...entry, mount }, "/releases/", null, text, 30)).rejects.toThrow(
    "/releases/: main without a title",
  );
});
