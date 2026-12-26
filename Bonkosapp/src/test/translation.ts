import { parseInline } from "../shared/text/inline";

export const linksOf = (text: string): string[] =>
  parseInline(text).flatMap((part) => (part.kind === "link" ? [part.href] : []));
export const fixedParts = (text: string): string[] =>
  parseInline(text)
    .flatMap((part) =>
      part.kind === "code" ? [part.text] : part.kind === "link" ? [part.href] : [],
    )
    .toSorted();
export const plain = (text: string): string => text.replace(/`[^`]*`|\]\([^)]*\)/g, " ");
export const numbers = (text: string): string[] =>
  (plain(text).match(/(?<![\w.-])\d+(?:[.,]\d+)*/g) ?? [])
    .map((number) => number.replace(",", "."))
    .toSorted();
