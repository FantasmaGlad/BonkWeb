import { describe, expect, it } from "vitest";
import { CATALOG } from "../../../test/fixtures";
import { answerTo, hashOfFragment, imageOfHash, readHash } from "./hash";

const HASH = "1f2e3d4c5b6a79880123456789abcdef".repeat(2);
const OTHER = "0".repeat(63).concat("a");
const SHA1 = "da39a3ee5e6b4b0d3255bfef95601890afd80709";
const FILE = "ubuntu-26.04.1-desktop-amd64.iso";

const pairs = (HASH.match(/../g) ?? []).join(" ");

describe("reading a pasted hash", () => {
  it.each([
    ["alone", HASH],
    ["with spaces around", `  ${HASH}\n`],
    ["in capitals", HASH.toUpperCase()],
    ["in pairs", pairs],
    ["in groups of eight", (HASH.match(/.{8}/g) ?? []).join(" ")],
    ["on two lines", `${HASH.slice(0, 48)}\n${HASH.slice(48)}`],
    ["with a prefix", `sha256:${HASH}`],
    ["with a prefix in capitals and a space", `SHA256: ${HASH.toUpperCase()}`],
    ["on a SHA256SUMS line, text mode", `${HASH}  ${FILE}`],
    ["on a SHA256SUMS line, binary mode", `${HASH} *${FILE}\n`],
    ["on a SHA256SUMS line, tab", `${HASH}\t${FILE}`],
    ["on a SHA256SUMS line, escaped name", `\\${HASH}  back\\\\slash.iso`],
    ["on a BSD line", `SHA256 (${FILE}) = ${HASH}`],
    ["on a BSD line, name with parentheses", `SHA256 (disc (1).iso) = ${HASH}`],
    ["before a name that holds another hash", `${HASH}  ${OTHER}.iso`],
    ["before a name in hexadecimal", `${HASH}  deadbeef`],
    ["after a name that holds another hash", `SHA256 (${OTHER}) = ${HASH}`],
    ["in the output of certutil", `SHA256 hash of ${FILE}:\n${HASH}\nCertUtil: done.`],
    [
      "in the output of Get-FileHash",
      `Algorithm Hash Path\n--------- ---- ----\nSHA256 ${HASH.toUpperCase()} C:\\${FILE}`,
    ],
    ["among other text", `The hash is ${HASH}`],
    ["twice the same", `${HASH}  a.iso\n${HASH}  b.iso`],
    ["between invisible marks", `\u2066${HASH}\u2069\ufeff`],
  ])("accepts it %s", (_, typed) => {
    expect(readHash(typed)).toEqual({ kind: "hash", hash: HASH });
  });

  it.each(["", "   ", "\n\t "])("takes %j as empty", (typed) => {
    expect(readHash(typed)).toEqual({ kind: "empty" });
  });

  it.each([
    ["a SHA-512", HASH + HASH],
    ["a SHA-1", SHA1],
    ["a hash cut short", HASH.slice(1)],
    ["a hash one character too long", `${HASH}0`],
    ["a character out of range", `${HASH.slice(1)}g`],
    ["two hashes, one per line", `${HASH}  a.iso\n${OTHER}  b.iso`],
    ["two hashes on one line", `${HASH} ${OTHER}`],
    ["two lines joined into one", `${HASH}  a.iso ${OTHER}  b.iso`],
    ["two BSD lines joined into one", `SHA256 (a) = ${OTHER} SHA256 (b) = ${HASH}`],
    ["a SHA-256 and a SHA-1", `${HASH} ${SHA1}`],
    ["a SHA-1 line whose name completes 64 characters", `${SHA1}  ${"ab".repeat(12)}`],
    ["two MD5", `${HASH.slice(0, 32)} ${HASH.slice(32)}`],
    ["an address", `https://example.org/${HASH}/${FILE}`],
    ["an address without its scheme", `example.org/${HASH}`],
    ["a file name", `${HASH}.iso`],
    ["a SHA-512 BSD line", `SHA512 (${FILE}) = ${HASH}${HASH}`],
    ["a BSD line of another algorithm", `BLAKE2s256 (${FILE}) = ${HASH}`],
    ["another prefix", `sha512:${HASH}`],
    ["a SHA-512 in the output of certutil", `SHA512 hash of ${FILE}:\n${HASH}${HASH}\nDone.`],
    ["a text too long to be a line", `${HASH}  ${"a".repeat(5000)}`],
  ])("refuses %s", (_, typed) => {
    expect(readHash(typed)).toEqual({ kind: "invalid" });
  });

  it("reads a fragment only when it is a bare hash", () => {
    expect(hashOfFragment(`#${HASH.toUpperCase()}`)).toBe(HASH);
    for (const fragment of ["", "#", "#main", `#${HASH}0`, `#sha256:${HASH}`, HASH]) {
      expect(hashOfFragment(fragment), fragment).toBe("");
    }
  });
});

describe("looking a hash up", () => {
  const listed = CATALOG.images.filter((image) => image.sha256);

  it.each(listed.map((image) => [image.id, image] as const))("finds %s", (_, image) => {
    expect(imageOfHash(CATALOG.images, image.sha256 ?? "")).toBe(image);
  });

  it("never gives an image without a hash", () => {
    expect(listed.length).toBe(CATALOG.images.length - 1);
    const bare = CATALOG.images.filter((image) => !image.sha256);
    for (const hash of ["", "undefined", HASH]) {
      expect(imageOfHash(bare, hash)).toBeUndefined();
      expect(imageOfHash(CATALOG.images, hash)).toBeUndefined();
    }
  });

  it("calls a hash unknown only once the catalog is read", () => {
    const reading = readHash(HASH);
    expect(answerTo(reading, { catalog: null, failed: false })).toEqual({ kind: "reading" });
    expect(answerTo(reading, { catalog: null, failed: true })).toEqual({ kind: "failed" });
    expect(answerTo(reading, { catalog: CATALOG, failed: false })).toEqual({ kind: "unknown" });
    expect(answerTo(readHash("x"), { catalog: null, failed: true })).toEqual({ kind: "invalid" });
    expect(answerTo(readHash(""), { catalog: null, failed: true })).toEqual({ kind: "empty" });
  });
});
