export type Inline =
  | { kind: "text"; text: string }
  | { kind: "code"; text: string }
  | { kind: "link"; text: string; href: string };

const MARKUP = /`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;

export const parseInline = (source: string): Inline[] => {
  const parts: Inline[] = [];
  let last = 0;
  for (const match of source.matchAll(MARKUP)) {
    if (match.index > last) {
      parts.push({ kind: "text", text: source.slice(last, match.index) });
    }
    const [whole, code, label, href] = match;
    parts.push(
      code !== undefined
        ? { kind: "code", text: code }
        : { kind: "link", text: label ?? "", href: href ?? "" },
    );
    last = match.index + whole.length;
  }
  if (last < source.length) {
    parts.push({ kind: "text", text: source.slice(last) });
  }
  return parts;
};

/** Spans of code that are Bonk command lines, for checking them against the published commands. */
export const commandSpans = (source: string): string[] =>
  parseInline(source).flatMap((part) =>
    part.kind === "code" && part.text.startsWith("bonk ") ? [part.text] : [],
  );
