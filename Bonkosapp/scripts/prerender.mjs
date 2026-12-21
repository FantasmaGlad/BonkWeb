import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import { CATALOG_FILE, CATALOG_SIGNATURE, SITE } from "../src/data/links.ts";
import { catalogResponder, readFiles } from "./catalog-files.mjs";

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
    globalThis.fetch = catalogResponder(null);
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

async function settled(element) {
  let last = "";
  let still = 0;
  for (let tick = 0; tick < 100 && still < 4; tick += 1) {
    await new Promise((resolve) => setTimeout(resolve, 50));
    still = element.innerHTML === last ? still + 1 : 0;
    last = element.innerHTML;
  }
  return last;
}

async function render(dom, entry, path) {
  dom.reconfigure({ url: `${SITE}${path}` });
  document.body.innerHTML = '<div id="root"></div>';
  const container = document.getElementById("root");
  const root = entry.mount(container);
  const html = await settled(container);
  root.unmount();
  const leaked = entry.visitorTexts(html);
  if (leaked.length > 0) {
    throw new Error(`${path}: text that depends on the visitor: ${leaked.join(", ")}`);
  }
  return html;
}

function fill(template, html, head) {
  const page = template
    .replace(/<title>.*?<\/title>\s*/s, "")
    .replace(/<meta\s+name="description"[^>]*>\s*/s, "")
    .replace("</head>", `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  if (!page.includes(html)) {
    throw new Error("no root element in the template");
  }
  return page;
}

function sitemap(paths) {
  const day = new Date().toISOString().slice(0, 10);
  const urls = paths.map(
    (path) => `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${day}</lastmod>\n  </url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

const dom = browser();
const entry = await import(ENTRY.href);
const catalog = await verifiedCatalog(entry.loadCatalog);
const template = await readFile(new URL("index.html", DIST), "utf8");
for (const { route, path } of [...entry.PAGES, entry.NOT_FOUND]) {
  const file = new URL(path.endsWith("/") ? `${path.slice(1)}index.html` : path.slice(1), DIST);
  await mkdir(new URL(".", file), { recursive: true });
  const html = await render(dom, entry, path);
  await writeFile(file, fill(template, html, entry.head(route, catalog)));
  console.log(`${path}: ${html.length} characters`);
}
await writeFile(
  new URL("sitemap.xml", DIST),
  sitemap([...entry.PAGES.map((page) => page.path), "/commands/"]),
);
const commandPage = await readFile(new URL("commands/index.html", DIST), "utf8");
await writeFile(new URL("llms.txt", DIST), entry.llms(catalog, commandPage));
await rm(new URL("../dist-ssr/", import.meta.url), { recursive: true, force: true });
dom.window.close();
