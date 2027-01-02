import { DIGESTS, digest } from "./digests.mjs";
import { fill, sitemap } from "./page.mjs";
import { render } from "./render.mjs";

const fileOf = (path) => (path.endsWith("/") ? `${path}index.html` : path).slice(1);

export async function* siteFiles(entry, { template, catalog, visit }) {
  const digests = new Map();
  for (const page of [...entry.PAGES, entry.NOT_FOUND]) {
    const { path, language } = page;
    const text = await entry.loadDictionary(language);
    visit(path);
    const html = await render(entry, path, catalog, text);
    const head = await entry.head(page, catalog, text);
    digests.set(path, digest(html));
    yield { file: fileOf(path), content: fill(template, html, head, entry.entryOf(language)) };
  }
  const listed = entry.PAGES.filter((page) => entry.indexed(page, catalog));
  yield { file: "sitemap.xml", content: sitemap([...listed, { path: "/commands/" }]) };
  const kept = listed.map(({ path }) => [path, digests.get(path)]);
  yield { file: DIGESTS, content: `${JSON.stringify(Object.fromEntries(kept))}\n` };
}
