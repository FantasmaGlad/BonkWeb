import { describe, expect, it } from "vitest";
import { COMMANDS } from "../../data/commands";
import { commandSpans } from "../../features/docs/lib/inline";
import type { Guide, GuideBlock } from "../../types/guide";
import { guidesEn } from "./en";
import { guidesFr } from "./fr";

const shape = (guides: readonly Guide[]) =>
  guides.map((guide) => ({
    id: guide.id,
    blocks: guide.blocks.map((block) =>
      block.kind === "command"
        ? block
        : { kind: block.kind, items: "items" in block ? block.items.length : 1 },
    ),
  }));

const texts = (block: GuideBlock): readonly string[] =>
  block.kind === "text" ? [block.text] : block.kind === "command" ? [] : block.items;

const commandLines = (guides: readonly Guide[]): string[] =>
  guides.flatMap((guide) =>
    guide.blocks.flatMap((block) =>
      block.kind === "command" ? [block.value] : texts(block).flatMap(commandSpans),
    ),
  );

const NAMES = COMMANDS.commands.map((entry) => entry.command);
const flagsOf = (rows: readonly { flag: string }[]): string[] =>
  rows.flatMap((row) => row.flag.match(/--[a-z0-9-]+/g) ?? []);

const entryOf = (line: string) => {
  const name = NAMES.filter((n) => line === n || line.startsWith(`${n} `)).sort(
    (a, b) => b.length - a.length,
  )[0];
  return COMMANDS.commands.find((entry) => entry.command === name);
};

describe("guide", () => {
  it("a les mêmes sections, blocs et commandes en anglais et en français", () => {
    expect(shape(guidesFr)).toEqual(shape(guidesEn));
    expect(commandLines(guidesFr)).toEqual(commandLines(guidesEn));
  });

  it.each(commandLines(guidesEn))("%s existe dans les commandes publiées", (line) => {
    const entry = entryOf(line);
    expect(entry, line).toBeDefined();
    const known = new Set([...flagsOf(entry?.options ?? []), ...flagsOf(COMMANDS.global)]);
    for (const flag of line.match(/--[a-z0-9-]+/g) ?? []) {
      expect(known.has(flag), `${line}: ${flag}`).toBe(true);
    }
  });

  it("garde des identifiants de section uniques", () => {
    expect(new Set(guidesEn.map((guide) => guide.id)).size).toBe(guidesEn.length);
  });
});
