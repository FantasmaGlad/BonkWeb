import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import { CATALOG_FILE, CATALOG_SIGNATURE, SITE } from "../src/data/links.ts";
import { catalogResponder, readFiles } from "./catalog-files.mjs";
import { catalogGaps } from "./catalog-gaps.mjs";
import { siteFiles } from "./site-files.mjs";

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

const dom = browser();
const entry = await import(ENTRY.href);
const catalog = await verifiedCatalog(entry.loadCatalog);
if (catalog) {
  const { market } = await entry.loadDictionary("en");
  for (const gap of catalogGaps(catalog, Object.keys(market.systems))) {
    console.warn(`catalog and descriptions differ: ${gap}`);
  }
}
const template = await readFile(new URL("index.html", DIST), "utf8");
const visit = (path) => dom.reconfigure({ url: `${SITE}${path}` });
for await (const { file, content } of siteFiles(entry, { template, catalog, visit })) {
  const target = new URL(file, DIST);
  await mkdir(new URL(".", target), { recursive: true });
  await writeFile(target, content);
  console.log(`${file}: ${content.length} characters`);
}
await rm(new URL("../dist-ssr/", import.meta.url), { recursive: true, force: true });
dom.window.close();
