import { describe, expect, it } from "vitest";
import { routeOf } from "../../app/routes";
import { UBUNTU_FINGERPRINT } from "../../data/guideCommands";
import { GUIDE_PAGES, type GuidePageId } from "../../data/guidePages";
import { SYSTEM_PAGES } from "../../data/systemPages";
import { parseInline } from "../../shared/text/inline";
import { DICTIONARIES, GUIDE_TEXTS } from "../../test/app";
import { bonkCalls, commandLines, shapeOf, textsOf, unknownFlags } from "../../test/commands";
import type { GuidePart } from "../../types/guide";
import { loadGuidePages } from "../guidePages";
import { LANGUAGES, type Language } from "../language";

const english = GUIDE_TEXTS.en;
const translated = LANGUAGES.filter(({ code }) => code !== "en");
const guides = GUIDE_PAGES.map((guide) => ({ guide }));

const said = (parts: readonly GuidePart[]): string[] =>
  parts.flatMap(({ title, blocks }) => [title, ...blocks.flatMap(textsOf)]);
const bodyOf = (code: Language, guide: GuidePageId): string[] => {
  const { intro, parts } = GUIDE_TEXTS[code][guide];
  return [intro, ...said(parts)];
};
const linksOf = (text: string): string[] =>
  parseInline(text).flatMap((part) => (part.kind === "link" ? [part.href] : []));
const fixedParts = (text: string): string[] =>
  parseInline(text)
    .flatMap((part) =>
      part.kind === "code" ? [part.text] : part.kind === "link" ? [part.href] : [],
    )
    .toSorted();
const plain = (text: string): string => text.replace(/`[^`]*`|\]\([^)]*\)/g, " ");
const numbers = (text: string): string[] =>
  (plain(text).match(/(?<![\w.-])\d+(?:[.,]\d+)*/g) ?? [])
    .map((number) => number.replace(",", "."))
    .toSorted();
const quoted = (text: string): string[] =>
  [...plain(text).matchAll(/"[^"]+"/g)].map(([label]) => label).toSorted();

describe.each(LANGUAGES)("guides ($code)", ({ code }) => {
  it("are the ones the page loads, each with its title and its need on the guide", async () => {
    const loaded = await loadGuidePages(code);
    expect(Object.keys(loaded)).toEqual([...GUIDE_PAGES]);
    expect(loaded["verify-iso"].title).toBe(GUIDE_TEXTS[code]["verify-iso"].title);
    const { items } = DICTIONARIES[code].docs.pages;
    expect(Object.keys(items)).toEqual([...GUIDE_PAGES]);
    for (const { title, need } of Object.values(items)) {
      expect(title.trim()).not.toBe("");
      expect(need.trim()).not.toBe("");
    }
  });

  it.each(guides)("have a short title and a description of their own ($guide)", ({ guide }) => {
    const { title, description } = GUIDE_TEXTS[code][guide];
    expect(title.length).toBeLessThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(200);
    expect(description.trim()).not.toBe("");
  });

  it("keep every command to copy free of marks", async () => {
    const loaded = await loadGuidePages(code);
    for (const guide of GUIDE_PAGES) {
      const lines = shapeOf(loaded[guide].parts);
      expect(lines).toEqual(shapeOf(english[guide].parts));
      expect(JSON.stringify(lines)).not.toMatch(/\p{Cf}/u);
    }
  });
});

describe.each(translated)("guides translated ($code)", ({ code }) => {
  it.each(guides)("keep the parts, the steps and the commands ($guide)", ({ guide }) => {
    expect(shapeOf(GUIDE_TEXTS[code][guide].parts)).toEqual(shapeOf(english[guide].parts));
  });

  it.each(guides)("keep options, codes, links and numbers in each text ($guide)", ({ guide }) => {
    const source = bodyOf("en", guide);
    for (const [index, text] of bodyOf(code, guide).entries()) {
      const original = source[index] ?? "";
      expect(text.trim(), original).not.toBe("");
      expect(fixedParts(text), original).toEqual(fixedParts(original));
      expect(numbers(text), original).toEqual(numbers(original));
      if (code !== "fr") {
        expect(quoted(text), original).toEqual(quoted(original));
      }
    }
  });
});

describe("a guide", () => {
  const lines = GUIDE_PAGES.flatMap((guide) => commandLines(english[guide].parts));

  it.each([...new Set(lines.flatMap(bonkCalls))])("gives a published command: %s", (line) => {
    expect(unknownFlags(line)).toEqual([]);
  });

  it("finds the commands inside a script", () => {
    expect(
      bonkCalls('list=$(bonk hash "$iso" --json) || exit\nbonk disk write a \\\n  --yes'),
    ).toEqual(['bonk hash "$iso" --json', "bonk disk write a --yes"]);
    expect(unknownFlags("bonk hash x --yes")).toEqual(["--yes"]);
    expect(unknownFlags("bonk nothing")).toBe("unknown command");
  });

  it.each(guides)("ends with a script that asks for JSON ($guide)", ({ guide }) => {
    const last = english[guide].parts.at(-1);
    expect(last?.id).toBe("script");
    const scripts = commandLines(last ? [last] : []).filter((line) => line.includes("\n"));
    expect(scripts.length).toBeGreaterThan(0);
    expect(scripts.join("\n")).toMatch(/bonk [^\n]*(?:\\\n[^\n]*)?--json/);
    expect(scripts.join("\n")).toMatch(/\bexit\b/);
  });

  it.each(guides)("writes nothing in a script without --yes ($guide)", ({ guide }) => {
    const writes = commandLines(english[guide].parts)
      .flatMap(bonkCalls)
      .filter(
        (line) => / (?:"|<)/.test(line) && /^bonk (?:disk write|vault (?:init|add)) /.test(line),
      );
    for (const line of writes) {
      expect(line).toContain("--yes");
    }
  });

  it.each(guides)("names each part once ($guide)", ({ guide }) => {
    const ids = english[guide].parts.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(guides)("leads only to pages and sections that exist ($guide)", ({ guide }) => {
    const sections = DICTIONARIES.en.docs.guides.map(({ id }) => id);
    for (const href of bodyOf("en", guide).flatMap(linksOf)) {
      if (href.startsWith("/")) {
        const [path = "", anchor] = href.split("#");
        expect(routeOf(path).view, href).not.toBe("notFound");
        expect(anchor === undefined || (path === "/docs/" && sections.includes(anchor)), href).toBe(
          true,
        );
      } else {
        expect(href).toMatch(/^https:\/\//);
      }
    }
  });

  it("leads from the guides to the pages of the systems, and gives the key of Ubuntu", () => {
    const links = GUIDE_PAGES.flatMap((guide) => bodyOf("en", guide).flatMap(linksOf));
    expect(links).toContain("/images/");
    expect(links).toContain(`/images/${SYSTEM_PAGES.find(({ id }) => id === "windows")?.id}/`);
    for (const { code } of LANGUAGES) {
      expect(bodyOf(code, "verify-iso").join("\n")).toContain(UBUNTU_FINGERPRINT);
    }
  });
});
