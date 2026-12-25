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
const FIRST_WORD = /^[0-9a-f]{8,}(?![0-9a-z])/;
const IN_A_NAME = /(?:[/._%-]|\S\\)[0-9a-f]{64}|[0-9a-f]{64}(?:[/\\_%-]|\.\w)/;

const joined = (text: string): string => {
  const groups = text.trim().split(/\s+/);
  const whole = groups.join("");
  const digest = groups.some(({ length }) => OTHER_DIGEST_LENGTHS.has(length));
  return !digest && SHA256.test(whole) ? whole : text;
};

const hashIn = (typed: string): string | undefined => {
  const text = joined(typed).split("\n").map(joined).join("\n");
  const [hash = "", ...others] = new Set(text.match(LONG_WORD));
  const [first = hash] = FIRST_WORD.exec(text) ?? [];
  const partial = CUT_SHORT.test(text) || IN_GROUPS.test(text);
  const single = others.length === 0 && first === hash && !partial;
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
