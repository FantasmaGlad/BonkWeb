import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { LANGUAGES } from "../src/i18n/language.ts";
import * as entry from "../src/prerender.tsx";
import { fill, sitemap } from "./page.mjs";

const TEMPLATE = readFileSync("index.html", "utf8");

it.each(LANGUAGES)("writes the file of a page in its language ($code)", (language) => {
  const page = fill(TEMPLATE, "<main></main>", "<title>T</title>", language);
  expect(page.match(/<html[^>]*>/g)).toEqual([
    `<html lang="${language.tag}" dir="${language.code === "ar" ? "rtl" : "ltr"}">`,
  ]);
  expect(page.match(/<title>/g)).toHaveLength(1);
});

it("lists every page of every language once, and dates only the releases", () => {
  const map = sitemap([...entry.PAGES, { path: "/commands/" }]);
  const listed = [...map.matchAll(/<loc>https:\/\/bonk-os\.app([^<]*)</g)].map(([, path]) => path);
  expect(listed).toEqual([...entry.PAGES.map(({ path }) => path), "/commands/"]);
  for (const { code } of LANGUAGES) {
    expect(listed).toContain(code === "en" ? "/docs/" : `/${code}/docs/`);
  }
  for (const [, path] of map.matchAll(/<loc>([^<]*)<\/loc><lastmod>/g)) {
    expect(path).toMatch(/\/releases\/\d/);
  }
});
