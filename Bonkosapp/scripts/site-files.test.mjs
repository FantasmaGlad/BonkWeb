import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { LANGUAGES, splitPath } from "../src/i18n/language.ts";
import * as entry from "../src/prerender.tsx";
import { siteFiles } from "./site-files.mjs";

const mount = (container, _catalog, text) => {
  container.innerHTML = `<main><h1>${text.nav.docs}</h1>${location.pathname}</main>`;
  return { unmount: () => undefined };
};

const written = async () => {
  const files = new Map();
  const site = siteFiles(
    { ...entry, mount },
    {
      template: readFileSync("index.html", "utf8"),
      catalog: null,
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
  expect(files.size).toBe(paths.length + 1);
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
  const files = await written();
  const listed = [...files.get("sitemap.xml").matchAll(/<loc>https:\/\/bonk-os\.app([^<]*)</g)];
  const pages = [...files.keys()].filter((file) => file.endsWith("index.html"));
  expect(listed.map(([, path]) => path)).toEqual([
    ...pages.map((file) => `/${file.replace(/index\.html$/, "")}`),
    "/commands/",
  ]);
  expect(listed).toHaveLength(entry.PAGES.length + 1);
});
