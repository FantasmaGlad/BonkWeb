import { expect, it } from "vitest";
import { parseSha256Sums } from "./sha256sums.mjs";

it("reads text and binary mode lines and skips the rest", () => {
  const a = "a".repeat(64);
  const b = "b".repeat(64);
  const sums = parseSha256Sums(`${a}  bonk.deb\n${b} *bonk.dmg\nnot a hash  other\n`);
  expect([...sums]).toEqual([
    ["bonk.deb", a],
    ["bonk.dmg", b],
  ]);
});
