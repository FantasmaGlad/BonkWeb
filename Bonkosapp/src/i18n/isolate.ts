const LATIN =
  /(?<![\w/.`])(?:https?:\/\/(?=[\s،؛])|\.(?=\d*[a-z])[a-z0-9]{2,6}(?![\w/])|[A-Za-z]+ \d+\+|"[A-Za-z][^"]*"|(?<!-)\d+(?:-\d+)+(?![\w-])|\d+(?:\(\w\))+)/g;

const isolateText = (text: string): string =>
  text
    .split(/(`[^`]*`)/)
    .map((part) =>
      part.startsWith("`") ? part : part.replace(LATIN, (term) => `\u2066${term}\u2069`),
    )
    .join("");

const isCommand = (value: unknown): boolean =>
  typeof value === "object" && value !== null && "kind" in value && value.kind === "command";

export const isolated = <T>(value: T): T => {
  if (typeof value === "string") {
    return isolateText(value) as T;
  }
  if (typeof value === "function") {
    return ((...args: unknown[]) => isolated(value(...args))) as T;
  }
  if (isCommand(value)) {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(isolated) as T;
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [
        key,
        key === "figure" || key === "film" ? entry : isolated(entry),
      ]),
    ) as T;
  }
  return value;
};
