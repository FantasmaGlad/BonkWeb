import type { Catalog, CatalogImage } from "../../../types/catalog";

export type HashReading = { kind: "empty" } | { kind: "invalid" } | { kind: "hash"; hash: string };

export type HashAnswer =
  | { kind: "empty" | "invalid" | "reading" | "failed" | "unknown" }
  | { kind: "known"; image: CatalogImage };

const LONGEST = 2048;
const INVISIBLE = /\p{Cf}/gu;
const MARK = /^(?:\\|sha256:)/;
const OTHER_ALGORITHM = /^(?!sha256\b)[\w/-]+\s*\(.*\)\s*=/m;
const HEXADECIMAL = /^[0-9a-f]+$/;
const SHA256_LENGTH = 64;
const DIGEST_LENGTHS = new Set([32, 40, 56, SHA256_LENGTH, 96, 128]);

const isSha256 = (word: string) => HEXADECIMAL.test(word) && word.length === SHA256_LENGTH;

const hashIn = (text: string): string | undefined => {
  if (OTHER_ALGORITHM.test(text)) {
    return undefined;
  }
  const words = text.split(/\s+/).map((word) => word.replace(MARK, ""));
  const digests = words.filter((word) => HEXADECIMAL.test(word) && DIGEST_LENGTHS.has(word.length));
  const [hash = words.join(""), ...others] = new Set(digests);
  return others.length === 0 && isSha256(hash) ? hash : undefined;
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
