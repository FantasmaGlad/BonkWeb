import { describe, expect, it } from "vitest";
import { COMMANDS, commandNamed } from "../../data/commands";
import { RELEASE_CHECK } from "../../data/releaseCheck";
import { RELEASE_KEY_FINGERPRINT } from "../../data/releaseKey";
import { TERMUX_DEVICES } from "../../data/termux";
import { commandSpans } from "../../shared/text/inline";
import type { Guide, GuideBlock } from "../../types/guide";
import { guidesAr } from "./ar";
import { guidesEn } from "./en";
import { guidesEs } from "./es";
import { guidesFr } from "./fr";
import { guidesHi } from "./hi";
import { guidesZh } from "./zh";

const TRANSLATED = Object.entries({
  fr: guidesFr,
  es: guidesEs,
  zh: guidesZh,
  hi: guidesHi,
  ar: guidesAr,
});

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

const FOREIGN: readonly string[] = [
  RELEASE_CHECK.signature,
  RELEASE_CHECK.provenance,
  TERMUX_DEVICES,
];
const bonkLine = (line: string): string =>
  /^termux-usb .* -e '([^']+)' \S+$/.exec(line)?.[1] ?? line;
const bonkLines = commandLines(guidesEn).flatMap((value) =>
  FOREIGN.includes(value) ? [] : value.split("\n").map(bonkLine),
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
  it.each(TRANSLATED)(
    "has the sections, blocks and commands of the English one (%s)",
    (_, guides) => {
      expect(shape(guides)).toEqual(shape(guidesEn));
      expect(commandLines(guides).toSorted()).toEqual(commandLines(guidesEn).toSorted());
    },
  );

  it.each(bonkLines)("%s is a published command", (line) => {
    const entry = entryOf(line);
    expect(entry, line).toBeDefined();
    const known = new Set([...flagsOf(entry?.options ?? []), ...flagsOf(COMMANDS.global)]);
    for (const flag of line.match(/--[a-z0-9-]+/g) ?? []) {
      expect(known.has(flag), `${line}: ${flag}`).toBe(true);
    }
  });

  it("shows every command of another program, as the data gives it", () => {
    expect(commandLines(guidesEn)).toEqual(expect.arrayContaining([...FOREIGN]));
  });

  it("checks a release against the key that signs it", () => {
    expect(RELEASE_CHECK.fingerprint.replaceAll(" ", "")).toBe(RELEASE_KEY_FINGERPRINT);
    for (const guides of [guidesEn, ...TRANSLATED.map(([, translated]) => translated)]) {
      expect(JSON.stringify(guides)).toContain(RELEASE_CHECK.fingerprint);
    }
  });

  it("names the image formats that the write command names", () => {
    const formats = (text: string) =>
      new Set(text.match(/\.(?:img|iso|\w*z2?|zip|zst|vhdx?|qcow2|vmdk)\b/g));
    const source = commandNamed("bonk write")?.args.find(({ flag }) => flag === "[SOURCE]");
    for (const [guides, language] of [
      [guidesEn, "en"],
      [guidesFr, "fr"],
    ] as const) {
      const said = guides
        .flatMap(({ blocks }) => blocks.flatMap(texts))
        .find((text) => text.includes(".qcow2"));
      expect(formats(said ?? "")).toEqual(formats(source?.text[language] ?? source?.text.en ?? ""));
      expect(formats(said ?? "").size).toBe(12);
    }
  });

  it("keeps section identifiers unique", () => {
    expect(new Set(guidesEn.map((guide) => guide.id)).size).toBe(guidesEn.length);
  });
});
