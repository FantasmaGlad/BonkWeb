import { describe, expect, it } from "vitest";
import { DICTIONARIES } from "../test/app";
import { loadDictionary } from "./dictionaries";
import type { Dictionary } from "./en";
import { LANGUAGES, type Language } from "./language";

type Leaf = { path: string; text: string };

const leaves = (value: unknown, path = ""): Leaf[] => {
  if (typeof value === "string") {
    return [{ path, text: value }];
  }
  if (typeof value === "function") {
    return leaves(value("<A>", "<B>", "<C>"), path);
  }
  return value && typeof value === "object"
    ? Object.entries(value).flatMap(([key, entry]) => leaves(entry, `${path}/${key}`))
    : [];
};

const fixedParts = (text: string): string[] =>
  [...text.matchAll(/`[^`]+`|\]\(([^)]+)\)|<[ABC]>|https?:\/\/[\w./-]*/g)]
    .map(([part]) => part)
    .toSorted();

const quoted = (text: string): string[] =>
  [...text.replaceAll(/`[^`]*`/g, "").matchAll(/"[^"]+"/g)].map(([part]) => part).toSorted();

const translated = LANGUAGES.filter(({ code }) => code !== "en").map(
  ({ code }) => [code, DICTIONARIES[code]] as [Language, Dictionary],
);
const english = leaves(DICTIONARIES.en);

describe("dictionaries", () => {
  it.each(LANGUAGES)("loads the texts of the language asked ($code)", async ({ code }) => {
    const loaded = await loadDictionary(code);
    expect(loaded.footer.docs).toBe(DICTIONARIES[code].footer.docs);
    expect(loaded.titles.docs).toBe(DICTIONARIES[code].titles.docs);
  });

  it.each(translated)("keeps commands, options, links and values in place (%s)", (_, text) => {
    const said = new Map(leaves(text).map((leaf) => [leaf.path, leaf.text]));
    for (const { path, text: source } of english) {
      if (!path.includes("/notes/") || path.startsWith("/processors")) {
        expect(fixedParts(said.get(path) ?? "absent"), path).toEqual(fixedParts(source));
        expect(Boolean(said.get(path)), path).toBe(Boolean(source));
      }
    }
  });

  it.each(translated)("describes the same systems as the English text (%s)", (_, text) => {
    const described = Object.keys(text.market.systems);
    expect(described.toSorted()).toEqual(Object.keys(DICTIONARIES.en.market.systems).toSorted());
  });

  it.each(translated)("gives every note and every system a text (%s)", (_, text) => {
    for (const { path, text: value } of [
      ...leaves(text.market.notes, "/notes"),
      ...leaves(text.market.systems, "/systems"),
    ]) {
      expect(value.trim(), path).not.toBe("");
    }
  });

  it.each(translated.filter(([code]) => code !== "fr"))(
    "quotes the labels of the window as the window writes them (%s)",
    (_, text) => {
      const said = new Map(leaves(text).map((leaf) => [leaf.path, leaf.text]));
      for (const { path, text: source } of english) {
        expect(quoted(said.get(path) ?? ""), path).toEqual(quoted(source));
      }
    },
  );
});
