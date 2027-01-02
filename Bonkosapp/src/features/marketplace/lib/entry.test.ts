import { expect, it } from "vitest";
import { isHashEntry } from "./entry";

const HASH = "1f2e3d4c5b6a79880123456789abcdef".repeat(2);
const BASE64 = "Hy49TFtqeYgBI0VniavN7x8uPUxbanmIASNFZ4mrze8=";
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
  ["the start of a hash, cut with dots", `${HASH.slice(0, 24)}...`],
  ["the end of a hash, after an ellipsis", `…${HASH.slice(-24)}`],
  ["the end of a hash, after dots", `...${HASH.slice(-8)}`],
  ["the two ends of a hash", `${HASH.slice(0, 8)}…${HASH.slice(-8)}`],
  ["the two short ends of a hash", "1f2e...cdef"],
  ["a short start of a hash, cut", "1f2e…"],
  ["eight letters, cut", "deadbeef…"],
  ["pairs cut short, with spaces", inPairs(" ").slice(0, 23)],
  ["pairs cut with an ellipsis", `${inPairs(" ").slice(0, 11)}…`],
  ["pairs cut short, with colons", inPairs(":").slice(0, 23)],
  ["pairs without a letter and a digit side by side", "11 aa 22 bb 33 cc"],
  ["blocks of eight, cut short", "1f2e3d4c 5b6a7988 0123"],
  ["blocks of eight, on two lines", "1f2e3d4c\n5b6a7988"],
  ["blocks of four, cut with dots", "1f2e 3d4c 5b6a..."],
  ["a hash in base64", BASE64],
  ["a hash in base64, without its padding", BASE64.slice(0, -1)],
  ["a hash in base64, with its prefix", `sha256-${BASE64}`],
  ["a hash in base64, with its prefix, cut", `sha256-${BASE64.slice(0, 20)}`],
  ["a short hash after its prefix", "sha256:1f2e3d4c"],
  ["a cut hash before a file name", `${HASH.slice(0, 20)} ubuntu-26.10.iso`],
  ["a cut hash before a file name, in capitals", `${HASH.slice(0, 20).toUpperCase()} *a.iso`],
  ["a cut hash in a sentence", `expected ${HASH.slice(0, 20)}, got nothing`],
  ["a hash with an invisible space inside", `${HASH.slice(0, 8)}\u200b${HASH.slice(8, 20)}`],
  ["a hash with an invisible joiner inside", `${HASH.slice(0, 8)}\u034f${HASH.slice(8, 20)}`],
  ["a cut hash between invisible marks", `\u2066${HASH.slice(0, 20)}\u2069`],
  ["a hash in wide characters", "１ｆ２ｅ３ｄ４ｃ５ｂ６ａ"],
  ["sixteen digits", "1234567890123456"],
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
  "cafe",
  "café",
  "CAFE 24.04",
  "cafe decade facade",
  "cafe…",
  "decade...",
  "facade feed…",
  "ubuntu 26.04...",
  "CentOS Stream 202608080808 live-min",
  "202608080808",
  "Fedora CoreOS 45.20261118.3.1 x86_64",
  "Gentoo 20261206 minimal",
  "Clonezilla 20261203-stonking",
  "nixos 26.05.2345.1f2e3d4c5b",
  "amd64…",
  "2026-12-24 10:30:45",
  "26.04",
  "facade feed",
  "x86_64",
])("reads %j as a name", (text) => {
  expect(isHashEntry(text)).toBe(false);
});
