import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { SYSTEM_PAGES } from "../src/data/systemPages.ts";
import { LANGUAGES, splitPath } from "../src/i18n/language.ts";
import * as entry from "../src/prerender.tsx";
import { CATALOG, image } from "../src/test/fixtures.ts";
import { siteFiles } from "./site-files.mjs";

const EVERY_SYSTEM = {
  families: SYSTEM_PAGES.map(({ id, name }) => ({ id, name, icon: "" })),
  images: SYSTEM_PAGES.map(({ id }) => image(id, id, "1")),
};

const mount = (container, catalog, text) => {
  const images = catalog?.images.length ?? "no";
  container.innerHTML = `<main><h1>${text.nav.docs}</h1>${location.pathname}</main><aside>${images} images</aside>`;
  return { unmount: () => undefined };
};

const written = async (catalog = null) => {
  const files = new Map();
  const site = siteFiles(
    { ...entry, mount },
    {
      template: readFileSync("index.html", "utf8"),
      catalog,
      visit: (path) => history.replaceState(null, "", path),
    },
  );
  for await (const { file, content } of site) {
    files.set(file, content);
  }
  return files;
};

it("writes one file for each page, in the language and at the address of that page", async () => {
  const files = await written();
  const paths = [...entry.PAGES, entry.NOT_FOUND].map(({ path }) => path);
  expect(files.size).toBe(paths.length + 2);
  for (const path of paths) {
    const content = files.get(path === "/404.html" ? "404.html" : `${path}index.html`.slice(1));
    const page = new DOMParser().parseFromString(content ?? "", "text/html");
    const { code, tag, dir } = LANGUAGES.find(({ code }) => code === splitPath(path).language);
    const text = await entry.loadDictionary(code);
    expect([page.documentElement.lang, page.documentElement.dir], path).toEqual([tag, dir]);
    expect(page.querySelector("main")?.textContent, path).toBe(`${text.nav.docs}${path}`);
    expect(page.title, path).toContain(" | Bonk");
    expect(page.querySelector('meta[property="og:url"]')?.content, path).toBe(
      path === "/404.html" ? undefined : `https://bonk-os.app${path}`,
    );
  }
});

it("lists every written page and the commands in the site map, not the page of unknown addresses", async () => {
  const files = await written(EVERY_SYSTEM);
  const listed = [...files.get("sitemap.xml").matchAll(/<loc>https:\/\/bonk-os\.app([^<]*)</g)];
  const pages = [...files.keys()].filter((file) => file.endsWith("index.html"));
  expect(listed.map(([, path]) => path)).toEqual([
    ...pages.map((file) => `/${file.replace(/index\.html$/, "")}`),
    "/commands/",
  ]);
  expect(listed).toHaveLength(entry.PAGES.length + 1);
  expect([...Object.keys(JSON.parse(files.get("pages.json"))), "/commands/"]).toEqual(
    listed.map(([, path]) => path),
  );
});

it("keeps a system without a hash out of the site map and of search engines, its page written", async () => {
  const systems = entry.PAGES.filter(({ route }) => route.view === "system");
  const files = await written(CATALOG);
  for (const { route, path } of systems) {
    const known = CATALOG.images.some(({ family }) => family === route.system);
    const content = files.get(`${path}index.html`.slice(1));
    expect(content.includes('content="noindex"'), path).toBe(!known);
    expect(files.get("sitemap.xml").includes(`${path}</loc>`), path).toBe(known);
  }
});

it("keeps every system in search engines when the catalog cannot be read", async () => {
  const files = await written(null);
  for (const { path } of entry.PAGES.filter(({ route }) => route.view === "system")) {
    expect(files.get(`${path}index.html`.slice(1)), path).not.toContain('content="noindex"');
    expect(files.get("sitemap.xml"), path).toContain(`${path}</loc>`);
  }
});

it("gives the catalog to the page and to its description", async () => {
  const files = await written(CATALOG);
  const page = new DOMParser().parseFromString(files.get("images/index.html"), "text/html");
  expect(page.querySelector("aside")?.textContent).toBe("9 images");
  expect(page.querySelector('meta[name="description"]')?.content).toContain("9 images");
});
