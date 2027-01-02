import { expect, it } from "vitest";
import { isHashEntry } from "./entry";

const HASH = "1f2e3d4c5b6a79880123456789abcdef".repeat(2);
const inPairs = (separator: string) => (HASH.match(/../g) ?? []).join(separator);

it.each([
  ["a whole hash", HASH],
  ["a hash in capitals, with spaces around", `  ${HASH.toUpperCase()} `],
  ["a line of SHA256SUMS", `${HASH} *ubuntu-26.10.iso`],
  ["an output of several lines", `SHA256 hash of a.iso:\n${HASH}\nCertUtil: done.`],
  ["a hash in pairs, with colons", inPairs(":")],
  ["a hash in pairs, with hyphens", inPairs("-")],
  ["a hash in pairs, with spaces", inPairs(" ")],
  ["sixteen pairs", inPairs(":").slice(0, 47)],
  ["a hash cut short", HASH.slice(0, 40)],
  ["the start of a hash", HASH.slice(0, 12)],
  ["an abbreviated hash", `${HASH.slice(0, 16)}…`],
  ["a hash and a letter too many", `${HASH}a`],
  ["a text longer than any name", "ubuntu ".repeat(400)],
])("reads %s as a hash", (_, text) => {
  expect(isHashEntry(text)).toBe(true);
});

it.each([
  "",
  " ",
  "ubuntu",
  "mint 22",
  "debian",
  "FreeBSD 14.3",
  "decade",
  "26.04",
  "facade feed",
  "x86_64",
])("reads %j as a name", (text) => {
  expect(isHashEntry(text)).toBe(false);
});
