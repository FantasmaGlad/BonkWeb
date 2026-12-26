import { cleanup } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { COMMANDS, commandNamed, ESSENTIAL_FLOW, REFERENCE_COMMANDS } from "../../data/commands";
import { open, prepareAppTests } from "../../test/app";
import { loadCommandTexts } from "../commandTexts";
import { LANGUAGES, localized } from "../language";

prepareAppTests();

const SHOWN = new Map(
  [...REFERENCE_COMMANDS, ...ESSENTIAL_FLOW.map(({ command }) => command)]
    .flatMap((name) => commandNamed(name) ?? [])
    .flatMap(({ text, args, options }) => [text, ...[...args, ...options].map((row) => row.text)])
    .concat(COMMANDS.global.map(({ text }) => text))
    .map((text) => [text.en, "fr" in text ? String(text.fr) : ""]),
);

const WORDS = /`[^`]+`|--[a-z-]+|=?\[?[\w:/.@-]*\w(?::\/\/)?/g;
const IN_BOTH_TONGUES =
  /^(?:archive|base|architecture|cache|cycle|format|images?|laser|machine|mode|multiple|notifications|proxy|scripts|signature|source|test|usage)$/i;
const wordsOf = (text: string): string[] => text.match(WORDS) ?? [];
const valuesOf = (english: string, french: string): string[] => {
  const kept = new Set(wordsOf(french));
  return wordsOf(english).filter((word) => kept.has(word) && !IN_BOTH_TONGUES.test(word));
};

const translated = LANGUAGES.filter(({ code }) => code !== "en" && code !== "fr");

describe.each(translated)("commands of the download page ($code)", ({ code }) => {
  it("have a translation for each text shown, and only for them", async () => {
    const commandTexts = await loadCommandTexts(code);
    expect(SHOWN.size).toBeGreaterThan(80);
    expect(Object.keys(commandTexts).toSorted()).toEqual([...SHOWN.keys()].toSorted());
    for (const [english, text] of Object.entries(commandTexts)) {
      expect(text.trim(), english).not.toBe("");
      expect(text, english).not.toBe(english);
    }
  });

  it("keep options, values, addresses and formats", async () => {
    const commandTexts = await loadCommandTexts(code);
    for (const [english, french] of SHOWN) {
      const text = commandTexts[english] ?? "";
      const lost = valuesOf(english, french).filter((value) => !text.includes(value));
      expect(lost, english).toEqual([]);
    }
  });

  it("show no English text on the page", () => {
    const { container } = open(localized("/install/", code));
    const said = [
      ...container.querySelectorAll("#commands dd, #commands summary span, #commands p"),
    ]
      .map((element) => element.textContent ?? "")
      .filter(Boolean);
    expect(said.length).toBeGreaterThan(SHOWN.size);
    const english = new Set([...SHOWN.keys()].map((text) => text.replaceAll("`", "")));
    expect(said.filter((text) => english.has(text))).toEqual([]);
    cleanup();
  });
});

it("finds the values of a text by what its French keeps", () => {
  expect(valuesOf("Keeps one medium (usb, sd)", "Garde un support (usb, sd)")).toEqual([
    "usb",
    "sd",
  ]);
});

it("shows the French texts of the data", () => {
  const { container } = open("/fr/install/");
  const [french = ""] = SHOWN.values();
  expect(container.textContent).toContain(french.replaceAll("`", ""));
});
