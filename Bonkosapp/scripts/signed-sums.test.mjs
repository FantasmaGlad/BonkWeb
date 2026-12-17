import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { assertSha256, checkSigner, verifySums } from "./signed-sums.mjs";

const TEST_KEY = "94D2C53F9B3D9E20D26A1AD73369482265A3EE6B";
const OTHER_KEY = "E0D048963FBEDAFB9F2222BB136519E9C6F990BA";
const REVOKED_KEY = "4394C5E02A523E8BF5D620D7D1182BDBA09B82C1";
const ARCHIVE = "bonk-cli-0.0.0-linux-x86_64.tar.gz";

const fixture = (name) => readFileSync(`scripts/fixtures/signed-sums/${name}`);
const sums = fixture("SHA256SUMS");
const signature = fixture("SHA256SUMS.asc");
const key = fixture("release-key.asc");
const otherSignature = fixture("SHA256SUMS.other.asc");
const otherKey = fixture("other-key.asc");
const bothKeys = fixture("both-keys.asc");
const revokedKey = fixture("revoked-key.asc");
const revokedSignature = fixture("SHA256SUMS.revoked.asc");

const validsig = (primary, signing = primary) =>
  `[GNUPG:] GOODSIG 0000000000000000 test\n[GNUPG:] VALIDSIG ${signing} 2026-12-17 1797499044 0 4 0 22 10 00 ${primary}\n`;

describe("signed SHA256SUMS", () => {
  it("verifies a published release with the release key kept in the repository", () => {
    const published = verifySums(fixture("v0.1.14.SHA256SUMS"), fixture("v0.1.14.SHA256SUMS.asc"));
    expect(published.has("bonk-cli-0.1.14-linux-x86_64.tar.gz")).toBe(true);
  });

  it("refuses a signature of a revoked key", () => {
    expect(() => verifySums(sums, revokedSignature, revokedKey, REVOKED_KEY)).toThrow(
      /not a valid signature/,
    );
  });

  it("accepts SHA256SUMS signed by the release key", () => {
    expect(verifySums(sums, signature, key, TEST_KEY).get(ARCHIVE)).toBe(
      "6824c3512364696f2e1c9342c6486d48085f1e9b1be748405074b78d7c14e168",
    );
  });

  it("refuses a signature made by another key", () => {
    expect(() => verifySums(sums, otherSignature, key, TEST_KEY)).toThrow(/not a valid signature/);
  });

  it("refuses another key given as the release key", () => {
    expect(() => verifySums(sums, otherSignature, otherKey, TEST_KEY)).toThrow(
      /not a valid signature/,
    );
  });

  it("refuses a signature of another key held in the key file next to the release key", () => {
    expect(() => verifySums(sums, otherSignature, bothKeys, TEST_KEY)).toThrow(
      /not a valid signature/,
    );
  });

  it("refuses a key file that is not an armored key", () => {
    expect(() => verifySums(sums, signature, Buffer.from("not a key"), TEST_KEY)).toThrow(
      "release key: gpg --dearmor failed",
    );
  });

  it("refuses an altered SHA256SUMS", () => {
    const altered = Buffer.from(sums.toString().replace("6824", "6825"));
    expect(() => verifySums(altered, signature, key, TEST_KEY)).toThrow(/not a valid signature/);
  });

  it.each([
    ["another primary key", validsig(OTHER_KEY), 0],
    ["no valid signature", "[GNUPG:] GOODSIG 0000000000000000 test\n", 0],
    ["a failed check", validsig(TEST_KEY), 1],
    ["two signers", `${validsig(TEST_KEY)}${validsig(OTHER_KEY)}`, 0],
    ["a revoked key", `[GNUPG:] REVKEYSIG 0000000000000000 test\n${validsig(TEST_KEY)}`, 0],
    ["a revoked key notice", `[GNUPG:] KEYREVOKED\n${validsig(TEST_KEY)}`, 0],
    ["the release key as signing key of another primary key", validsig(OTHER_KEY, TEST_KEY), 0],
  ])("refuses a gpgv status with %s", (_, status, exitCode) => {
    expect(() => checkSigner(status, exitCode, TEST_KEY)).toThrow(/not a valid signature/);
  });

  it.each([
    ["the release key alone", validsig(TEST_KEY)],
    ["a subkey of the release key", validsig(TEST_KEY, OTHER_KEY)],
    ["an expired release key", `[GNUPG:] EXPKEYSIG 0000000000000000 test\n${validsig(TEST_KEY)}`],
  ])("accepts a gpgv status signed by %s", (_, status) => {
    expect(() => checkSigner(status, 0, TEST_KEY)).not.toThrow();
  });
});

describe("downloaded file against the signed SHA256SUMS", () => {
  const signed = verifySums(sums, signature, key, TEST_KEY);

  it("accepts the listed hash", () => {
    expect(() => assertSha256(ARCHIVE, Buffer.from("bonk\n"), signed)).not.toThrow();
  });

  it.each([
    ["altered file", ARCHIVE, "bonk!\n"],
    ["unlisted file", "bonk-cli-0.0.0-linux-aarch64.tar.gz", "bonk\n"],
  ])("refuses an %s", (_, name, content) => {
    expect(() => assertSha256(name, Buffer.from(content), signed)).toThrow(
      `${name}: hash does not match the signed SHA256SUMS`,
    );
  });
});
