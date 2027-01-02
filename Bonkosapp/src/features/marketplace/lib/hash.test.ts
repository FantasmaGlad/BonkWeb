import { describe, expect, it } from "vitest";
import { CATALOG } from "../../../test/fixtures";
import { answerTo, hashOfFragment, imageOfHash, readHash, withoutLastBreaks } from "./hash";

const HASH = "1f2e3d4c5b6a79880123456789abcdef".repeat(2);
const OTHER = "0".repeat(63).concat("a");
const SHA1 = "da39a3ee5e6b4b0d3255bfef95601890afd80709";
const FILE = "ubuntu-26.04.1-desktop-amd64.iso";

const inPairs = (hash: string, separator: string) => (hash.match(/../g) ?? []).join(separator);
const pairs = inPairs(HASH, " ");
const base64 = (hash: string) =>
  btoa(String.fromCharCode(...(hash.match(/../g) ?? []).map((pair) => Number.parseInt(pair, 16))));
const CUT_PATH = `Algorithm Hash Path\n--------- ---- ----\nSHA256    ${HASH.toUpperCase()} `;

describe("reading a pasted hash", () => {
  it.each([
    ["alone", HASH],
    ["with spaces around", `  ${HASH}\n`],
    ["in capitals", HASH.toUpperCase()],
    ["in pairs", pairs],
    ["in pairs, with colons", inPairs(HASH, ":")],
    ["in pairs, with colons and capitals", inPairs(HASH.toUpperCase(), ":")],
    ["in pairs, with dashes", inPairs(HASH, "-")],
    ["in pairs with colons, after a prefix", `sha256:${inPairs(HASH, ":")}`],
    ["in pairs with colons, before a name", `${inPairs(HASH, ":")}  ${FILE}`],
    ["in capitals and in small letters", `${HASH.toUpperCase()}\n${HASH}`],
    ["in the output of Get-FileHash, path cut", `${CUT_PATH}C:\\Users\\me\\debian-2026...`],
    ["in the output of Get-FileHash, path cut by one sign", `${CUT_PATH}C:\\Users\\me\\cafe…`],
    [
      "in the output of Get-FileHash, path cut after a space",
      `${CUT_PATH}C:\\Users\\Ann Lee\\debian-2026...  \n`,
    ],
    ["in the output of Get-FileHash, share cut", `${CUT_PATH}\\\\nas\\iso\\debian-2026...`],
    ["in the output of Get-FileHash, path of Linux cut", `${CUT_PATH}/home/me/debian-2026...`],
    ["on a BSD line, name in hexadecimal", `SHA256 (deadbeef) = ${HASH}`],
    ["on a SHA256SUMS line, name as long as a base64 hash", `${HASH}  ${"name-".repeat(8)}abc`],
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
    ["before a name in hexadecimal", `${HASH}  deadbeef`],
    ["before a name with a date", `${HASH}  CentOS-Stream-10-20261215.0-x86_64.iso`],
    ["in the output of OpenSSL", `SHA2-256(${FILE})= ${HASH}`],
    ["between quotes", `"${HASH}"`],
    ["in JSON", `{"${FILE}": "${HASH}"}`],
    ["after an equals sign", `sha256=${HASH}`],
    ["after a prefix with a dash", `SHA-256:${HASH}`],
    ["at the end of a sentence", `The hash is ${HASH}.`],
    ["in the output of certutil, in pairs", `SHA256 hash of ${FILE}:\n${pairs}\r\nCertUtil: done.`],
    ["in the output of certutil", `SHA256 hash of ${FILE}:\n${HASH}\nCertUtil: done.`],
    [
      "in the output of Get-FileHash",
      `Algorithm Hash Path\n--------- ---- ----\nSHA256 ${HASH.toUpperCase()} C:\\${FILE}`,
    ],
    ["among other text", `The hash is ${HASH}`],
    ["twice the same", `${HASH}  a.iso\n${HASH}  b.iso`],
    [
      "in the CHECKSUM file of AlmaLinux",
      `# AlmaLinux-10.3-x86_64-dvd.iso: 10824908800 bytes\nSHA256 (AlmaLinux-10.3-x86_64-dvd.iso) = ${HASH}`,
    ],
    [
      "in the CHECKSUM file of Rocky Linux",
      `# Rocky-10.3-x86_64-minimal.iso: 1512439808 bytes\nSHA256 (Rocky-10.3-x86_64-minimal.iso) = ${HASH}`,
    ],
    [
      "in the SHA256SUM file of CentOS Stream",
      `# CentOS-Stream-10-20261215.0-x86_64-dvd1.iso: 8123121664 bytes\nSHA256 (CentOS-Stream-10-20261215.0-x86_64-dvd1.iso) = ${HASH}`,
    ],
    [
      "in the CHECKSUM file of Fedora",
      `# Fedora-Workstation-Live-44-1.7.x86_64.iso: 2684354560 bytes\nSHA256 (Fedora-Workstation-Live-44-1.7.x86_64.iso) = ${HASH}`,
    ],
    ["after a size in bytes", `Size: 6482123456 bytes\nSHA256: ${HASH}`],
    ["after the date of a snapshot", `Snapshot 20261224\n${HASH}`],
    ["after a date alone", `20261224 ${HASH}`],
    ["before a name with spaces and a date", `${HASH}  my images 20261224.iso`],
    [
      "in the output of certutil, name in hexadecimal",
      `SHA256 hash of deadbeefcafe:\r\n${HASH}\r\nCertUtil: done.`,
    ],
    [
      "in the list of Get-FileHash, path with spaces and a date",
      `Algorithm : SHA256\nHash      : ${HASH.toUpperCase()}\nPath      : C:\\Users\\Ann Lee\\Snapshot 20261224 dvd.iso`,
    ],
    ["between French quotes", `Empreinte « ${HASH} »`],
    ["between Chinese marks", `SHA-256：“${HASH}”，`],
    ["with an invisible joiner inside", `${HASH.slice(0, 8)}\u034f${HASH.slice(8)}`],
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
    ["a mismatch on one line", `got ${OTHER}, expected ${HASH}`],
    ["a mismatch on two lines", `got: ${OTHER},\nexpected: ${HASH}`],
    ["a hash cut short before another", `${OTHER.slice(1)}  ${HASH}`],
    ["a hash with a wrong character before another", `${OTHER.slice(1)}g  ${HASH}`],
    ["a short beginning of a hash before another", `deadbeef  ${HASH}`],
    ["a hash cut with dots before another", `got 1f2e3d4c5b... expected ${HASH}`],
    ["a hash cut with an ellipsis before another", `got 1f2e3d4c5b… expected ${HASH}`],
    ["the end of a hash before another", `got ...89abcdef expected ${HASH}`],
    ["digits cut with dots before another", `got 12345678... expected ${HASH}`],
    ["digits cut with an ellipsis before another", `got 12345678… expected ${HASH}`],
    ["digits after dots before another", `got ...12345678 expected ${HASH}`],
    ["digits after an ellipsis, last", `expected ${HASH} got …1234`],
    ["digits around dots before another", `got 1234...5678 expected ${HASH}`],
    ["a hash in pairs before another", `got ${pairs} expected ${HASH}`],
    ["a hash with colons before another", `got ${pairs.replaceAll(" ", ":")} expected ${HASH}`],
    [
      "a hash in groups of eight before another",
      `got ${(OTHER.match(/.{8}/g) ?? []).join(" ")} expected ${HASH}`,
    ],
    ["a short hash without dots after another", `${HASH} deadbeef`],
    ["a short hash without dots, further", `expected ${HASH} got 1f2e3d4c5b6a`],
    ["a short hash without dots, first in its line", `expected ${HASH}\n1f2e3d4c5b6a`],
    ["a short hash without dots before another", `got 1f2e3d4c5b, expected ${HASH}`],
    ["a short hash after its prefix", `expected ${HASH}, got sha256:1f2e3d4c5b6a`],
    ["a short hash in brackets", `${HASH} (was 1f2e3d4c5b6a)`],
    ["a short hash that ends a sentence", `expected ${HASH}, got 1f2e3d4c5b6a.`],
    ["a short hash between two BSD lines", `SHA256 (a) = 1f2e3d4c5b SHA256 (b) = ${HASH}`],
    ["another hash in pairs, both with colons", `${inPairs(HASH, ":")}\n${inPairs(OTHER, ":")}`],
    ["a short hash after a name", `${HASH}  ${FILE} 1f2e3d4c5b6a`],
    ["the two ends of a hash before another", `got 1f2e 89ab expected ${HASH}`],
    ["the two ends of a hash, longer", `got 1f2e3d 89abcdef expected ${HASH}`],
    ["the two ends of a hash on two lines", `${HASH}\ngot 1f2e3d\n89abcd`],
    [
      "a hash in two parts before another",
      `got ${OTHER.slice(0, 30)} ${OTHER.slice(30)} for ${HASH}`,
    ],
    ["a hash in two uneven parts", `got ${OTHER.slice(0, 60)} ${OTHER.slice(60)} for ${HASH}`],
    ["a hash in two parts on its line", `${OTHER.slice(0, 48)} ${OTHER.slice(48)}\n${HASH}`],
    ["a hash in base64 before another", `got ${base64(OTHER)} expected ${HASH}`],
    ["a hash in base64 after another", `expected ${HASH}, got sha256-${base64(HASH)}`],
    ["a hash in base64 with slashes", `${HASH} ${base64("fbefbe".repeat(10).concat("ffff"))}`],
    ["a hash in base64 without its padding", `${HASH} ${base64(OTHER).replace("=", "")}`],
    ["a hash in base64 for addresses", `${HASH} ${"-_3e".repeat(10)}abc`],
    ["a hash in base64 alone", base64(HASH)],
    ...["[]", "{}", "<>", "||", "«»", "“”", "，；", "：，"].flatMap(([before, after]) => [
      [
        `a hash in base64 between ${before} and ${after}`,
        `${HASH} got${before}${"-_3e".repeat(10)}abc${after}`,
      ],
      [`a short hash between ${before} and ${after}`, `${HASH} got${before}1f2e3d4c5b6a${after}`],
    ]),
    ["a short hash with a single letter", `got 1234567a expected ${HASH}`],
    ["a short hash cut after its digits", `got 12345678 9abc expected ${HASH}`],
    ["the two ends of a hash around dots", `got 12345678...89ab expected ${HASH}`],
    ["a hash in pairs whose last has the letter", `got ${"12 ".repeat(8)}ab expected ${HASH}`],
    ...["-", "_", "/", "\\", "."].map((sign) => [
      `a hash in groups joined by ${sign}`,
      `1f2e3d4c${sign}5b6a7988 ${HASH}`,
    ]),
    ["the two ends of a hash, letters in the first", `got 1a…5598 expected ${HASH}`],
    [
      "a short hash after the output of certutil",
      `SHA256 hash of deadbeefcafe:\n${HASH}\n1f2e3d4c5b6a`,
    ],
    ["another hash in pairs with dashes", `got ${inPairs(OTHER, "-")} expected ${HASH}`],
    ["a SHA-1 in pairs with colons", inPairs(SHA1, ":")],
    ["a SHA-1 in pairs with colons, beside", `${HASH}\n${inPairs(SHA1, ":")}`],
    ["a SHA-512 in pairs with colons", inPairs(HASH + HASH, ":")],
    ["pairs with two separators", inPairs(HASH, ":").replace(":", "-")],
    ["pairs cut short", inPairs(HASH.slice(2), ":")],
    ["pairs of another algorithm", `md5:${inPairs(HASH, ":")}`],
    ["a cut path that holds another hash", `${CUT_PATH}C:\\iso\\${OTHER}...`],
    ["a hash cut with dots after a path", `${HASH} C:\\iso 1f2e3d4c...`],
    ["a hash cut with dots after a cut path", `${HASH} C:\\iso\\debian-2026... 1f2e3d4c...`],
    ["two hashes in CSV", `${OTHER},a\n${HASH} ,b`],
    ["two hashes in JSON", `{"a.iso": "${OTHER}", "b": ${HASH} }`],
    ["two hashes between bars", `${OTHER}| ${HASH}`],
    ["a name that holds another hash", `${HASH}  ${OTHER}.iso`],
    ["a BSD line whose name is another hash", `SHA256 (${OTHER}) = ${HASH}`],
    ["a hash and a SHA-224", `${HASH} ${"ab".repeat(28)}`],
    ["a hash and a SHA-384", `${HASH} ${"ab".repeat(48)}`],
    ["a hash and a SHA-512", `${HASH} ${"ab".repeat(64)}`],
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
    ["another algorithm on the second line", `${FILE}\nSHA3-256(${FILE})= ${HASH}`],
    ["a truncated SHA-512", `SHA512/256 (${FILE}) = ${HASH}`],
    ["a Windows path", `C:\\iso\\${HASH}`],
    ["another prefix", `sha512:${HASH}`],
    ["a SHA-512 in the output of certutil", `SHA512 hash of ${FILE}:\n${HASH}${HASH}\nDone.`],
    ["a text too long to be a line", `${HASH}  ${"a".repeat(5000)}`],
  ])("refuses %s", (_, typed) => {
    expect(readHash(typed)).toEqual({ kind: "invalid" });
  });

  it("reads letters of either case, whatever the hash holds", () => {
    const mixed = [...HASH].map((sign, at) => (at % 2 ? sign.toUpperCase() : sign)).join("");
    expect(mixed).not.toBe(HASH);
    expect(readHash(mixed)).toEqual({ kind: "hash", hash: HASH });
    expect(readHash(`${mixed} ${HASH}`)).toEqual({ kind: "hash", hash: HASH });
  });

  it("answers at once on a long text without an end in sight", () => {
    for (const piece of ["1f:", "1f2e ", "c:\\a", "/a", "a-", "1f2e3d4c5b6a…", `${HASH} `]) {
      const start = performance.now();
      readHash(piece.repeat(2048).slice(0, 2048));
      expect(performance.now() - start, piece).toBeLessThan(200);
    }
  });

  it("reads up to 2048 characters", () => {
    const line = (length: number) => `${HASH}  `.padEnd(length, "a-");
    expect(readHash(line(2048)).kind).toBe("hash");
    expect(readHash(line(2049)).kind).toBe("invalid");
  });

  it("drops the line breaks that end a text, at once on a long one", () => {
    expect(withoutLastBreaks(`${HASH}\r\n\n`)).toBe(HASH);
    expect(withoutLastBreaks("a\nb")).toBe("a\nb");
    const long = `${"\n".repeat(200_000)}x`;
    const start = performance.now();
    expect(withoutLastBreaks(long)).toBe(long);
    expect(performance.now() - start).toBeLessThan(500);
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

  it("finds a hash the catalog writes in capitals", () => {
    const [first] = listed;
    if (!first?.sha256) throw new Error("no image with a hash");
    const capitals = { ...first, sha256: first.sha256.toUpperCase() };
    expect(imageOfHash([capitals], first.sha256)).toBe(capitals);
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
