export const parseSha256Sums = (text) =>
  new Map(
    [...text.matchAll(/^([0-9a-f]{64})\s+\*?(\S+)$/gm)].map(([, hash, name]) => [name, hash]),
  );
