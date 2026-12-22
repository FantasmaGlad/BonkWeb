import { RELEASES } from "../../../data/links";
import { RELEASE_CHECK } from "../../../data/releaseCheck";
import type { Guide } from "../../../types/guide";

export const releaseEn: Guide = {
  id: "release",
  title: "Verify a download of Bonk",
  summary: "The signed hashes and the build provenance of each release.",
  blocks: [
    {
      kind: "text",
      text: `The package managers and the install scripts check what they download. For a file downloaded by hand, take \`SHA256SUMS\`, \`SHA256SUMS.asc\` and \`bonk-release-key.asc\` from the same [release](${RELEASES}). On Linux, in the folder of the files:`,
    },
    { kind: "command", value: RELEASE_CHECK.signature },
    {
      kind: "text",
      text: `The signature is good when \`gpg\` shows the fingerprint \`${RELEASE_CHECK.fingerprint}\`. The last command then answers OK for each downloaded file. On Windows, \`Get-FileHash\`, and on macOS, \`shasum -a 256\` give the hash to compare with its line of \`SHA256SUMS\`.`,
    },
    {
      kind: "text",
      text: "The provenance names the source commit and the workflow that built the file. The GitHub command line checks it once signed in:",
    },
    { kind: "command", value: RELEASE_CHECK.provenance },
  ],
};
