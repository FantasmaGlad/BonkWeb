import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseSha256Sums } from "./sha256sums.mjs";

export const RELEASE_KEY_FINGERPRINT = "9F67B75803CE75260FB0D8952F20472E7865EDF1";

export function checkSigner(status, exitCode, expected = RELEASE_KEY_FINGERPRINT) {
  const signers = [...status.matchAll(/^\[GNUPG:\] VALIDSIG (?:\S+ ){9}(\S+)$/gm)].map(
    ([, primary]) => primary,
  );
  if (exitCode !== 0 || signers.length === 0 || signers.some((signer) => signer !== expected)) {
    throw new Error(`SHA256SUMS.asc: not a valid signature of the release key ${expected}`);
  }
}

function gnupg(dir, tool, args) {
  const result = spawnSync(tool, args, {
    cwd: dir,
    encoding: "utf8",
    env: { PATH: process.env.PATH, GNUPGHOME: dir },
  });
  if (result.error) throw new Error(`${tool}: ${result.error.message}`);
  return result;
}

function keyring(dir) {
  const result = gnupg(dir, "gpg", ["--batch", "--dearmor", "--output", "keyring.gpg", "key.asc"]);
  if (result.status !== 0) throw new Error(`release key: gpg --dearmor failed: ${result.stderr}`);
  return join(dir, "keyring.gpg");
}

export function verifySums(sums, signature, key, expected = RELEASE_KEY_FINGERPRINT) {
  const dir = mkdtempSync(join(tmpdir(), "bonk-gpgv-"));
  try {
    const files = { "key.asc": key, SHA256SUMS: sums, "SHA256SUMS.asc": signature };
    for (const [name, content] of Object.entries(files)) writeFileSync(join(dir, name), content);
    const args = ["--status-fd", "1", "--keyring", keyring(dir), "SHA256SUMS.asc", "SHA256SUMS"];
    const result = gnupg(dir, "gpgv", args);
    checkSigner(result.stdout, result.status, expected);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  return parseSha256Sums(sums.toString());
}

export async function download(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

export async function verifiedSums(base) {
  const files = ["SHA256SUMS", "SHA256SUMS.asc", "bonk-release-key.asc"];
  const [sums, signature, key] = await Promise.all(
    files.map((file) => download(`${base}/${file}`)),
  );
  try {
    return verifySums(sums, signature, key);
  } catch (error) {
    throw new Error(`${base}: ${error.message}`);
  }
}

export function assertSha256(name, data, sums) {
  const actual = createHash("sha256").update(data).digest("hex");
  if (!sums.has(name) || actual !== sums.get(name)) {
    throw new Error(`${name}: hash does not match the signed SHA256SUMS`);
  }
}
