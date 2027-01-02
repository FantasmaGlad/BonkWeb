import { expect, it, vi } from "vitest";
import { splitPath } from "../src/i18n/language.ts";
import { loadSystemPages } from "../src/i18n/systemPages.ts";
import * as entry from "../src/prerender.tsx";
import { parseInline } from "../src/shared/text/inline.ts";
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

it("writes every hash of a system in its page, the versions past their support included", async () => {
  const listed = CATALOG.images.filter(({ family }) => family === "ubuntu");
  const page = await rendered("/fr/images/ubuntu/", CATALOG);
  const main = page.querySelector("main").textContent;
  const links = [...page.querySelectorAll("#sha256 li a")].map((link) => link.href);
  for (const { id, sha256, url, official_page } of listed) {
    expect(links, id).toContain(url ?? official_page);
    expect(main, id).toContain(sha256 ?? "20.04.6");
  }
  const { market } = await textOf("/fr/images/ubuntu/");
  expect(page.querySelector("section details")?.textContent).toContain(market.images.older);
});

it("writes the texts of a system without a catalog", async () => {
  const page = await rendered("/images/ubuntu/", null);
  const { systems } = await loadSystemPages("en");
  expect(title(page)).toBe("Ubuntu");
  const [choose] = parseInline(systems.ubuntu.choose);
  expect(page.querySelector("main").textContent).toContain(choose.text);
});

it("refuses a page whose main stays empty", async () => {
  const mount = (container) => {
    container.innerHTML = "<main></main>";
    return { unmount: () => undefined };
  };
  visit("/releases/");
  const text = await textOf("/releases/");
  await expect(render({ ...entry, mount }, "/releases/", null, text, 30)).rejects.toThrow(
    "/releases/: main without a title, or not whole",
  );
});
