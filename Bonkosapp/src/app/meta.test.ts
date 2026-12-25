import { describe, expect, it } from "vitest";
import { en } from "../i18n/en";
import { fr } from "../i18n/fr";
import { CATALOG } from "../test/fixtures";
import { headFor } from "./meta";

const FACTS = {
  version: "0.1.0",
  source: "https://github.com/FantasmaGlad/Bonk",
  language: "en",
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
