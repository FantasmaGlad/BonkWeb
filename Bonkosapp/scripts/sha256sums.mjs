/** File name to hash, from the lines of a SHA256SUMS file in text or binary mode. */
export const parseSha256Sums = (text) =>
  new Map(
    [...text.matchAll(/^([0-9a-f]{64})\s+\*?(\S+)$/gm)].map(([, hash, name]) => [name, hash]),
  );
