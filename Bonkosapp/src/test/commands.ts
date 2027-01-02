import { COMMANDS } from "../data/commands";
import { commandSpans } from "../shared/text/inline";
import type { GuideBlock, GuidePart } from "../types/guide";

const flagsIn = (text: string): string[] => text.match(/--[a-z0-9-]+/g) ?? [];

export const unknownFlags = (line: string): readonly string[] | "unknown command" => {
  const [entry] = COMMANDS.commands
    .filter(({ command }) => line === command || line.startsWith(`${command} `))
    .toSorted((a, b) => b.command.length - a.command.length);
  if (!entry) {
    return "unknown command";
  }
  const known = [...entry.options, ...COMMANDS.global].flatMap(({ flag }) => flagsIn(flag));
  return flagsIn(line).filter((flag) => !known.includes(flag));
};

export const textsOf = (block: GuideBlock): readonly string[] => {
  switch (block.kind) {
    case "text":
      return [block.text];
    case "steps":
      return block.items;
    case "command":
      return [];
    case "rows":
      return block.rows.flatMap(({ term, text }) => [term, text]);
    case "figure":
      return [block.alt, block.caption];
  }
};

export const commandLines = (parts: readonly GuidePart[]): string[] =>
  parts.flatMap(({ blocks }) =>
    blocks.flatMap((block) =>
      block.kind === "command" ? [block.value] : textsOf(block).flatMap(commandSpans),
    ),
  );

const fixedOf = (block: GuideBlock) => {
  switch (block.kind) {
    case "steps":
      return { start: block.start };
    case "figure":
      return { figure: block.figure.id };
    default:
      return {};
  }
};

const CALL = /(?<![\w.-])bonk (?:[^\n|&;)'"]|"[^"\n]*")+/g;

export const bonkCalls = (value: string): string[] =>
  (value.replace(/\\\n\s*/g, "").match(CALL) ?? []).map((call) => call.trim());

export const shapeOf = (parts: readonly GuidePart[]) =>
  parts.map(({ id, blocks }) => ({
    id,
    blocks: blocks.map((block) =>
      block.kind === "command"
        ? block
        : { kind: block.kind, texts: textsOf(block).length, ...fixedOf(block) },
    ),
  }));
