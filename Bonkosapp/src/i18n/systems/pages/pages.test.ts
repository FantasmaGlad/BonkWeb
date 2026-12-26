import { describe, expect, it } from "vitest";
import { COMMANDS } from "../../../data/commands";
import { SYSTEM_PAGES } from "../../../data/systemPages";
import { commandSpans, parseInline } from "../../../shared/text/inline";
import { SYSTEM_TEXTS } from "../../../test/app";
import type { SystemPageText } from "../../../types/systemPage";
import { LANGUAGES } from "../../language";
import { loadSystemPages } from "../../systemPages";

const FIELDS = ["title", "description", "choose", "verify", "limits"] as const;
const BODY = ["choose", "verify", "limits"] as const;
const entries = SYSTEM_PAGES.map(({ id, name }) => ({ id, name }));
const english = SYSTEM_TEXTS.en.systems;
const linksOf = (text: string) =>
  parseInline(text).flatMap((part) => (part.kind === "link" ? [part.href] : []));
const fixedParts = (text: string) =>
  parseInline(text)
    .flatMap((part) =>
      part.kind === "code" ? [part.text] : part.kind === "link" ? [part.href] : [],
    )
    .toSorted();
const fingerprints = (text: string) => text.match(/\b[0-9A-F]{16}\b|(?:\b[0-9A-F]{4}\b ?){10}/g);
const withoutName = (text: string, name: string) => text.replaceAll(name, "").toLowerCase();

describe.each(LANGUAGES)("texts of the systems ($code)", ({ code }) => {
  const { labels, systems } = SYSTEM_TEXTS[code];

  it("are the ones the page loads", async () => {
    const loaded = await loadSystemPages(code);
    expect(Object.keys(loaded.systems)).toEqual(Object.keys(systems));
    expect(loaded.systems.ubuntu.title).toBe(systems.ubuntu.title);
  });

  it("cover every system and every label", () => {
    expect(Object.keys(systems).toSorted()).toEqual(entries.map(({ id }) => id).toSorted());
    for (const said of Object.values(labels)) {
      expect(said.trim()).not.toBe("");
    }
  });

  it.each(entries)("keep commands, files, links and keys in place ($id)", ({ id }) => {
    for (const field of BODY) {
      expect(fixedParts(systems[id][field]), field).toEqual(fixedParts(english[id][field]));
      expect(fingerprints(systems[id][field]), field).toEqual(fingerprints(english[id][field]));
    }
  });

  it.each(entries)("name the system, the file and the hash in the title ($id)", ({ id, name }) => {
    const { title, description } = systems[id];
    expect(title).toContain(name);
    expect(title).toMatch(/ISO|imagen?|镜像|इमेज|صور/i);
    expect(title).toContain("SHA-256");
    expect(title.length).toBeLessThanOrEqual(70);
    expect(description).toContain("SHA-256");
    expect(description.length).toBeLessThanOrEqual(200);
  });

  it.each(FIELDS)("differ from one system to another by more than the name (%s)", (field) => {
    const said = entries.map(({ id, name }) => withoutName(systems[id][field], name));
    expect(said.every((text) => text.trim())).toBe(true);
    expect(new Set(said).size).toBe(said.length);
  });
});

describe("a text", () => {
  const sentences = ({ choose, verify, limits }: SystemPageText, name: string) =>
    new Set(
      [choose, verify, limits].flatMap((text) => withoutName(text, name).split(/(?<=[.:]) /)),
    );

  it("shares no sentence with another system", () => {
    const counts = new Map<string, number>();
    for (const { id, name } of entries) {
      for (const sentence of sentences(english[id], name)) {
        counts.set(sentence, (counts.get(sentence) ?? 0) + 1);
      }
    }
    const shared = [...counts].filter(([, count]) => count > 1).map(([sentence]) => sentence);
    expect(shared).toEqual([]);
  });

  it.each(entries)("leads to a page of the publisher ($id)", ({ id }) => {
    const [link] = linksOf(english[id].verify);
    expect(link).toMatch(/^https:\/\//);
  });

  it.each(entries)("links the guide only at its sections ($id)", ({ id }) => {
    const inside = BODY.flatMap((field) => linksOf(english[id][field])).filter((href) =>
      href.startsWith("/"),
    );
    for (const href of inside) {
      expect(href).toMatch(/^\/docs\/#(?:vault|hybrid)$/);
    }
  });

  const lines = entries.flatMap(({ id }) =>
    BODY.flatMap((field) => commandSpans(english[id][field])),
  );

  it.each(lines)("gives a published command: %s", (line) => {
    const entry = COMMANDS.commands.find(({ command }) => line.startsWith(`${command} `));
    const known = [...(entry?.options ?? []), ...COMMANDS.global].flatMap(
      ({ flag }) => flag.match(/--[a-z0-9-]+/g) ?? [],
    );
    expect(entry, line).toBeDefined();
    expect(known).toEqual(expect.arrayContaining(line.match(/--[a-z0-9-]+/g) ?? []));
  });
});
