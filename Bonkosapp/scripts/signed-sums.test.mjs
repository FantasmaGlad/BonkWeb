import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { assertSha256, checkSigner, verifySums } from "./signed-sums.mjs";

const TEST_KEY = "94D2C53F9B3D9E20D26A1AD73369482265A3EE6B";
const OTHER_KEY = "E0D048963FBEDAFB9F2222BB136519E9C6F990BA";
const ARCHIVE = "bonk-cli-0.0.0-linux-x86_64.tar.gz";

const fixture = (name) => readFileSync(`scripts/fixtures/signed-sums/${name}`);
const sums = fixture("SHA256SUMS");
const signature = fixture("SHA256SUMS.asc");
const key = fixture("release-key.asc");
const otherSignature = fixture("SHA256SUMS.other.asc");
const otherKey = fixture("other-key.asc");
const bothKeys = fixture("both-keys.asc");

const validsig = (primary) =>
  `[GNUPG:] GOODSIG 0000000000000000 test\n[GNUPG:] VALIDSIG ${primary} 2026-12-17 1797499044 0 4 0 22 10 00 ${primary}\n`;

describe("signed SHA256SUMS", () => {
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
  ])("refuses a gpgv status with %s", (_, status, exitCode) => {
    expect(() => checkSigner(status, exitCode, TEST_KEY)).toThrow(/not a valid signature/);
  });

  it("accepts a gpgv status signed by the release key alone", () => {
    expect(() => checkSigner(validsig(TEST_KEY), 0, TEST_KEY)).not.toThrow();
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
