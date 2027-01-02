import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { loadFilm } from "../features/docs/film/loadFilm";
import { en } from "../i18n/en";
import { fr } from "../i18n/fr";
import { guidePagesEn } from "../i18n/guides/en";
import { guidePagesFr } from "../i18n/guides/fr";
import { systemPagesEn } from "../i18n/systems/pages/en";
import { CATALOG } from "../test/fixtures";
import { mp4Facts } from "../test/mp4";
import { headFor, isIndexed } from "./meta";

const FACTS = {
  version: "0.1.0",
  source: "https://github.com/FantasmaGlad/Bonk",
  language: "en",
  systems: systemPagesEn.systems,
  guides: guidePagesEn,
} as const;
const structured = (head: string) =>
  JSON.parse(head.match(/<script type="application\/ld\+json">(.*)<\/script>/)?.[1] ?? "{}");

describe("head of prerendered pages", () => {
  it("describes the Systems page by the catalog figures, at its canonical address", () => {
    const head = headFor(en, { view: "marketplace" }, CATALOG, FACTS);
    expect(head).toContain("of 9 images of 4 systems, read every day");
    expect(head).toContain('<link rel="canonical" href="https://bonk-os.app/images/" />');
    expect(structured(head)["@type"]).toBe("BreadcrumbList");
    expect(structured(head).itemListElement[1].name).toBe("Systems");
  });

  it("gives only verifiable facts about the app", () => {
    const app = structured(headFor(en, { view: "home" }, null, FACTS));
    expect(app).toMatchObject({ "@type": "SoftwareApplication", softwareVersion: "0.1.0" });
    expect(Object.keys(app)).not.toContain("aggregateRating");
    expect(Object.keys(app)).not.toContain("offers");
  });

  it.each([
    [en, "Linux and Android"],
    [fr, "Linux et Android"],
  ])(
    "names disc burning, and the systems that do it, wherever the home page is described",
    (text, systems) => {
      const head = headFor(text, { view: "home" }, null, FACTS);
      for (const said of [
        /<meta name="description" content="([^"]*)"/.exec(head)?.[1],
        /<meta property="og:description" content="([^"]*)"/.exec(head)?.[1],
        structured(head).description,
        text.home.lead,
      ]) {
        expect(said).toMatch(new RegExp(`CD, DVD (?:and|et) BD (?:on|sous) ${systems}\\b`));
      }
      expect(head).toMatch(/<title>[^<]*(?:discs|disques)/);
    },
  );

  it.each([en, fr])("names every system that runs Bonk on the home page", (text) => {
    for (const system of ["Linux", "Windows", "macOS", "FreeBSD", "Android"]) {
      expect(text.home.lead.split(". ")[0]).toContain(system);
      expect(text.descriptions.home).toContain(system);
    }
  });

  it("gives a processor and a version their own title, address and trail", () => {
    const processor = headFor(
      en,
      { view: "processor", processor: { arch: "i686", slug: "x86" } },
      null,
      FACTS,
    );
    expect(processor).toContain(
      "<title>Download for 32-bit x86 (i686, i386) processors | Bonk</title>",
    );
    expect(processor).toContain('<link rel="canonical" href="https://bonk-os.app/install/x86/" />');
    expect(processor).toContain("Needs a processor with SSE2.");
    expect(
      structured(processor).itemListElement.map((step: { name: string }) => step.name),
    ).toEqual(["Bonk", "Download and commands", "x86"]);
    const release = headFor(en, { view: "release", version: "0.1.8" }, null, FACTS);
    expect(release).toContain("<title>Version 0.1.8: files and checksums | Bonk</title>");
    expect(structured(release).itemListElement[2].item).toBe("https://bonk-os.app/releases/0.1.8/");
  });

  it("gives a system its own title, description, address and trail of three steps", () => {
    const { title, description } = systemPagesEn.systems.ubuntu;
    const head = headFor(en, { view: "system", system: "ubuntu" }, CATALOG, FACTS);
    expect(head).toContain(`<title>${title}</title>`);
    expect(head).toContain(`<meta name="description" content="${description}" />`);
    expect(head).toContain('<link rel="canonical" href="https://bonk-os.app/images/ubuntu/" />');
    expect(head).not.toContain("noindex");
    expect(
      structured(head).itemListElement.map(({ name, item }: { name: string; item: string }) => [
        name,
        item,
      ]),
    ).toEqual([
      ["Bonk", "https://bonk-os.app/"],
      ["Systems", "https://bonk-os.app/images/"],
      ["Ubuntu", "https://bonk-os.app/images/ubuntu/"],
    ]);
  });

  it("gives a guide its own title, description, address and trail of three steps", () => {
    const { title, description } = guidePagesEn["verify-iso"];
    const head = headFor(en, { view: "guide", guide: "verify-iso" }, null, FACTS);
    expect(head).toContain(`<title>${title}</title>`);
    expect(head).toContain(`<meta name="description" content="${description}" />`);
    expect(head).toContain('<link rel="canonical" href="https://bonk-os.app/docs/verify-iso/" />');
    expect(head).toContain('hreflang="ar" href="https://bonk-os.app/ar/docs/verify-iso/"');
    expect(head).not.toContain("noindex");
    expect(
      structured(head).itemListElement.map(({ name, item }: { name: string; item: string }) => [
        name,
        item,
      ]),
    ).toEqual([
      ["Bonk", "https://bonk-os.app/"],
      ["Guide", "https://bonk-os.app/docs/"],
      [en.docs.pages.items["verify-iso"].title, "https://bonk-os.app/docs/verify-iso/"],
    ]);
  });

  it("describes the film of a guide by its files, its length and its day", async () => {
    const { text } = await loadFilm("fr");
    const facts = { ...FACTS, language: "fr", guides: guidePagesFr, film: text } as const;
    const head = headFor(fr, { view: "guide", guide: "write-usb" }, null, facts);
    const [, film] = [...head.matchAll(/ld\+json">(.*)<\/script>/g)].map(([, data = "{}"]) =>
      JSON.parse(data),
    );
    expect(head).toContain(
      `<link rel="preload" as="image" href="${text.film.poster}" fetchpriority="high" />`,
    );
    const bytes = readFileSync("src/assets/films/write-fr.mp4");
    expect(film).toEqual({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: text.label,
      description: text.description.replaceAll("`", ""),
      thumbnailUrl: `https://bonk-os.app${text.film.poster}`,
      contentUrl: `https://bonk-os.app${text.film.video}`,
      uploadDate: "2026-12-30",
      duration: `PT${Math.round(mp4Facts(bytes).seconds)}S`,
      inLanguage: "fr",
    });
  });

  it("keeps a system out of search engines while the catalog gives it no version or no hash", () => {
    const route = { view: "system", system: "ubuntu" } as const;
    const others = CATALOG.images.filter(({ family }) => family !== "ubuntu");
    const bare = CATALOG.images.map(({ sha256: _, ...image }) => image);
    const unnamed = CATALOG.images.map((image) => ({ ...image, version: "" }));
    expect(isIndexed(route, CATALOG)).toBe(true);
    for (const catalog of [
      { ...CATALOG, images: others },
      { ...CATALOG, images: bare },
      { ...CATALOG, images: unnamed },
      { ...CATALOG, families: [] },
    ]) {
      expect(isIndexed(route, catalog)).toBe(false);
      const head = headFor(en, route, catalog, FACTS);
      expect(head).toContain('<meta name="robots" content="noindex" />');
      expect(head).toContain(`<title>${systemPagesEn.systems.ubuntu.title}</title>`);
    }
    expect(isIndexed({ view: "marketplace" }, null)).toBe(true);
    expect(isIndexed(route, null)).toBe(true);
  });

  it("escapes the text and works without a catalog", () => {
    const head = headFor(
      { ...en, titles: { ...en.titles, download: 'a "b" <c>' } },
      { view: "download" },
      null,
      FACTS,
    );
    expect(head).toContain("<title>a &quot;b&quot; &lt;c&gt;</title>");
    expect(headFor(en, { view: "marketplace" }, null, FACTS)).toContain(
      `<meta name="description" content="${en.market.intro}" />`,
    );
  });
});
