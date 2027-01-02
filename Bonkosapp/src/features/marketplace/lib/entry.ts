import { INVISIBLE, LONGEST, readHash } from "./hash";

const LONG_RUN = /[0-9a-f]{16}|(?=[0-9a-f]*[a-f])[0-9a-f]{12}/;
const ALGORITHM = /\b(?:sha-?\d|md5)/;
const BASE64 =
  /(?<![\w+/-])(?:[\w+/-]{43}=|(?=[\w+/-]*[a-z])(?=[\w+/-]*[A-Z])(?=[\w+/-]*\d)[\w+/-]{43}(?![\w+/-]))/;
const TOKEN = /\.{2,}|[\p{L}\p{N}](?:[\p{L}\p{N}]|\.(?=[\p{L}\p{N}]))*/gu;
const CUT = /^\./;
const HEX = /^[0-9a-f]+$/;
const MIXED = /\d[a-f]|[a-f]\d/;
const SHORTEST = { whole: 12, cut: 4, cutWord: 8 };
const MANY_GROUPS = 6;

const runsIn = (text: string): string[][] => {
  const runs: string[][] = [[]];
  for (const token of text.match(TOKEN) ?? []) {
    if (CUT.test(token) || HEX.test(token)) {
      runs.at(-1)?.push(token);
    } else {
      runs.push([]);
    }
  }
  return runs;
};

const isPartOfHash = (run: readonly string[]): boolean => {
  const groups = run.filter((token) => HEX.test(token));
  const whole = groups.join("");
  const mixed = MIXED.test(groups.length < MANY_GROUPS ? groups.join(" ") : whole);
  if (groups.length === run.length) {
    return mixed && whole.length >= SHORTEST.whole;
  }
  return (
    (mixed && whole.length >= SHORTEST.cut) ||
    groups.some(({ length }) => length >= SHORTEST.cutWord)
  );
};

export const isHashEntry = (entered: string): boolean => {
  if (entered.length > LONGEST) {
    return true;
  }
  const text = entered.normalize("NFKC").replace(INVISIBLE, "");
  const lower = text.toLowerCase();
  return (
    LONG_RUN.test(lower) ||
    ALGORITHM.test(lower) ||
    BASE64.test(text) ||
    runsIn(lower).some(isPartOfHash) ||
    readHash(entered).kind === "hash"
  );
};
