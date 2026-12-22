import { SOURCE } from "./links";
import { RELEASE_KEY_FINGERPRINT } from "./releaseKey";

export const RELEASE_CHECK = {
  fingerprint: RELEASE_KEY_FINGERPRINT.replace(/(.{4})(?=.)/g, "$1 "),
  signature: `gpg --import bonk-release-key.asc
gpg --verify SHA256SUMS.asc SHA256SUMS
sha256sum --check --ignore-missing SHA256SUMS`,
  provenance: `gh attestation verify <FILE> --repo ${new URL(SOURCE).pathname.slice(1)}`,
} as const;
