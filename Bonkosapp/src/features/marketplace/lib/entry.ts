import { LONGEST, readHash } from "./hash";

const LONG_RUN = /[0-9a-f]{32}/i;
const IN_PAIRS = /(?:[0-9a-f]{2}[:-]){15}[0-9a-f]{2}/i;
const ALONE = /^[0-9a-f]{12,}…?$/i;

export const isHashEntry = (text: string): boolean =>
  text.length > LONGEST ||
  LONG_RUN.test(text) ||
  IN_PAIRS.test(text) ||
  ALONE.test(text.trim()) ||
  readHash(text).kind === "hash";
