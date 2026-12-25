import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import { CATALOG_FILE, CATALOG_SIGNATURE, SITE } from "../src/data/links.ts";
import { catalogResponder, readFiles } from "./catalog-files.mjs";
import { render } from "./render.mjs";

const DIST = new URL("../dist/", import.meta.url);
const ENTRY = new URL("../dist-ssr/prerender.js", import.meta.url);

const online = globalThis.fetch;
const download = (url) => online(url, { signal: AbortSignal.timeout(20_000) });

async function verifiedCatalog(loadCatalog) {
  try {
    const files = await readFiles([CATALOG_FILE, CATALOG_SIGNATURE], download);
    globalThis.fetch = catalogResponder(files);
    return await loadCatalog();
  } catch (error) {
    console.warn(`catalog unreadable, systems page written without it: ${error}`);
    return null;
  }
}

function browser() {
  const dom = new JSDOM("<!doctype html><html><body></body></html>", {
    url: `${SITE}/`,
    pretendToBeVisual: true,
  });
  const { window } = dom;
  window.scrollTo = () => undefined;
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  window.HTMLElement.prototype.scrollIntoView = () => undefined;
  const values = [
    "window",
    "document",
    "navigator",
    "location",
    "history",
    "localStorage",
    "sessionStorage",
    "HTMLElement",
    "Element",
    "Node",
  ];
  const methods = [
    "getComputedStyle",
    "requestAnimationFrame",
    "cancelAnimationFrame",
    "addEventListener",
    "removeEventListener",
    "scrollTo",
    "matchMedia",
  ];
  const define = (name, value) =>
    Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
  for (const name of values) {
    define(name, window[name]);
  }
  for (const name of methods) {
    define(name, window[name].bind(window));
  }
  globalThis.IS_REACT_ACT_ENVIRONMENT = false;
  return dom;
}

function fill(template, html, head, { tag, dir }) {
  const page = template
    .replace('<html lang="en">', `<html lang="${tag}" dir="${dir}">`)
    .replace(/<title>.*?<\/title>\s*/s, "")
    .replace(/<meta\s+name="description"[^>]*>\s*/s, "")
    .replace("</head>", `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  if (!page.includes(html)) {
    throw new Error("no root element in the template");
  }
  return page;
}

function sitemap(pages) {
  const urls = pages.map(({ path, modified }) => {
    const date = modified ? `<lastmod>${modified}</lastmod>` : "";
    return `  <url><loc>${SITE}${path}</loc>${date}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

const dom = browser();
const entry = await import(ENTRY.href);
const catalog = await verifiedCatalog(entry.loadCatalog);
const template = await readFile(new URL("index.html", DIST), "utf8");
for (const page of [...entry.PAGES, entry.NOT_FOUND]) {
  const { path, language } = page;
  const text = await entry.loadDictionary(language);
  const file = new URL(path.endsWith("/") ? `${path.slice(1)}index.html` : path.slice(1), DIST);
  await mkdir(new URL(".", file), { recursive: true });
  dom.reconfigure({ url: `${SITE}${path}` });
  const html = await render(entry, path, catalog, text);
  await writeFile(
    file,
    fill(template, html, entry.head(page, catalog, text), entry.entryOf(language)),
  );
  console.log(`${path}: ${html.length} characters`);
}
await writeFile(new URL("sitemap.xml", DIST), sitemap([...entry.PAGES, { path: "/commands/" }]));
await rm(new URL("../dist-ssr/", import.meta.url), { recursive: true, force: true });
dom.window.close();
