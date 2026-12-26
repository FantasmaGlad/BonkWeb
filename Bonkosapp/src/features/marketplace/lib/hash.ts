import type { Catalog, CatalogImage } from "../../../types/catalog";

export type HashReading = { kind: "empty" } | { kind: "invalid" } | { kind: "hash"; hash: string };

export type HashAnswer =
  | { kind: "empty" | "invalid" | "reading" | "failed" | "unknown" }
  | { kind: "known"; image: CatalogImage };

const LONGEST = 2048;
const INVISIBLE = /\p{Cf}/gu;
const SHA256 = /^[0-9a-f]{64}$/;
const LONG_WORD = /[0-9a-z]{32,}/g;
const OTHER_DIGEST_LENGTHS = new Set([32, 40, 56]);
const OTHER_ALGORITHM =
  /(?:blake|gost|keccak|md5|ripemd|rmd|sha-?1|sha3|sha-?512|skein|sm3|streebog)[\w/-]*\s*(?:\([^\n]*\)\s*=|[:=])/;
const CUT_SHORT = /[0-9a-f]{4,}(?:\.{3}|…)|(?:\.{3}|…)[0-9a-f]{4,}/;
const IN_GROUPS = /(?:[0-9a-f]{2}[ :-]){8}|(?:[0-9a-f]{4,16}[ :]){4}/;
const IN_PAIRS =
  /(?<![0-9a-z])(?<!(?<![0-9a-z])[0-9a-f]{2}[:-])[0-9a-f]{2}([:-])(?:[0-9a-f]{2}\1){30}[0-9a-f]{2}(?![0-9a-z]|[:-][0-9a-f])/g;
const IN_BASE64 = /(?:^|[\s"'`(,;:=]|sha-?256[-:])[0-9a-z+/_-]{43}(?![0-9a-z+/_-]|\.\w)/;
const CUT_PATH = /(?<=\s)(?:[a-z]:\\|\\\\|\/)(?:[^\n\\/]*[\\/])*[^\s\\/]*(?:\.{3}|…)[ \r]*$/gm;
const FILE_NAMES = /(?<=^\\?[0-9a-f]{64}(?: {2}| \*|\t))\S+[ \r]*$|\([^\n=]*\)\s*=/gm;
const BETWEEN_WORDS = /(?:[\s"'`()[\]{}<>,;:|=]|\.(?!\w))+/;
const HEX_WORD = /^[0-9a-f]{4,}$/;
const SHORTEST_CUT = 8;
const FIRST_WORD = /^[0-9a-f]{8,}(?![0-9a-z])/;
const IN_A_NAME = /(?:[/._%-]|\S\\)[0-9a-f]{64}|[0-9a-f]{64}(?:[/\\_%-]|\.\w)/;

const joined = (text: string): string => {
  const groups = text.trim().split(/\s+/);
  const whole = groups.join("");
  const digest = groups.some(({ length }) => OTHER_DIGEST_LENGTHS.has(length));
  return !digest && SHA256.test(whole) ? whole : text;
};

const holdsShortHash = (text: string, hash: string): boolean => {
  let run = 0;
  for (const word of text.split(BETWEEN_WORDS)) {
    run = word !== hash && HEX_WORD.test(word) ? run + word.length : 0;
    if (run >= SHORTEST_CUT) {
      return true;
    }
  }
  return false;
};

const holdsPart = (text: string, hash: string): boolean => {
  const unnamed = text.replace(FILE_NAMES, " ");
  return (
    CUT_SHORT.test(text.replace(CUT_PATH, "")) ||
    IN_GROUPS.test(text) ||
    IN_BASE64.test(unnamed) ||
    holdsShortHash(unnamed, hash)
  );
};

const hashIn = (typed: string): string | undefined => {
  const whole = typed.match(LONG_WORD)
    ? typed
    : typed.replace(IN_PAIRS, (pairs) => pairs.replace(/[:-]/g, ""));
  const text = joined(whole).split("\n").map(joined).join("\n");
  const [hash = "", ...others] = new Set(text.match(LONG_WORD));
  const [first = hash] = FIRST_WORD.exec(text) ?? [];
  const single = others.length === 0 && first === hash && !holdsPart(text, hash);
  const named = OTHER_ALGORITHM.test(text) || IN_A_NAME.test(text);
  return single && !named && SHA256.test(hash) ? hash : undefined;
};

export const withoutLastBreaks = (typed: string): string => {
  let end = typed.length;
  while (typed[end - 1] === "\n" || typed[end - 1] === "\r") {
    end -= 1;
  }
  return typed.slice(0, end);
};

export const readHash = (typed: string): HashReading => {
  if (typed.length > LONGEST) {
    return { kind: "invalid" };
  }
  const text = typed.replace(INVISIBLE, "").trim().toLowerCase();
  if (!text) {
    return { kind: "empty" };
  }
  const hash = hashIn(text);
  return hash ? { kind: "hash", hash } : { kind: "invalid" };
};

export const hashOfFragment = (fragment: string): string =>
  /^#([0-9a-f]{64})$/i.exec(fragment)?.[1]?.toLowerCase() ?? "";

export const imageOfHash = (
  images: readonly CatalogImage[],
  hash: string,
): CatalogImage | undefined => images.find((image) => image.sha256?.toLowerCase() === hash);

export const answerTo = (
  reading: HashReading,
  { catalog, failed }: { catalog: Catalog | null; failed: boolean },
): HashAnswer => {
  if (reading.kind !== "hash") {
    return reading;
  }
  if (!catalog) {
    return { kind: failed ? "failed" : "reading" };
  }
  const image = imageOfHash(catalog.images, reading.hash);
  return image ? { kind: "known", image } : { kind: "unknown" };
};
