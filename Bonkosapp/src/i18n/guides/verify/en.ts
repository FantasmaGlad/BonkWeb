import { UBUNTU_CHECK, UBUNTU_FINGERPRINT, VERIFY } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { rows, steps, text } from "../blocks";

export const verifyEn: GuidePageText = {
  title: "Verify an ISO with SHA-256 on Windows, macOS and Linux | Bonk",
  description:
    "Compute the SHA-256 of an ISO on Windows, macOS or Linux, compare it with the publisher's, check the signature, and have Bonk refuse a file that differs.",
  intro:
    "Compute the SHA-256 of the file and compare it with the one its publisher gives. When the 64 characters are the same, the file is the one the publisher hashed. When they differ, download it again and write nothing.",
  parts: [
    {
      id: "need",
      title: "What is needed",
      blocks: [
        text(
          "The image as it was downloaded. A compressed image is hashed before it is unpacked, unless its publisher says otherwise.",
        ),
        text(
          "The SHA-256 its publisher gives, on the download page or in a file such as `SHA256SUMS` or `CHECKSUM`. The page of a [system](/images/) names that file and gives the hash of its images in the catalog.",
        ),
      ],
    },
    {
      id: "proof",
      title: "What a hash proves, and what a signature proves",
      blocks: [
        text(
          "An equal hash proves that the file has not changed, by accident or on purpose, since the hash was computed. It does not say who computed it: whoever can replace the image on a server can also replace the hash next to it.",
        ),
        text(
          "A valid signature proves that the holder of a key signed the hash file. It has value once the fingerprint of the key is the one the publisher gives, read somewhere else than next to the image.",
        ),
      ],
    },
    {
      id: "compute",
      title: "Compute the hash",
      blocks: [
        text("Windows, in PowerShell. SHA-256 is its default algorithm:"),
        VERIFY.powershell,
        text("Windows, in the command prompt. The algorithm has to be named:"),
        VERIFY.prompt,
        text("macOS:"),
        VERIFY.macos,
        text("Linux:"),
        VERIFY.linux,
        text("Any system with Bonk, which also gives SHA-512, SHA-1 and MD5:"),
        VERIFY.bonk,
      ],
    },
    {
      id: "compare",
      title: "Compare it",
      blocks: [
        text(
          "With the publisher's `SHA256SUMS` in the folder of the image, one command computes and compares. On Linux:",
        ),
        VERIFY.compareLinux,
        text("On macOS:"),
        VERIFY.compareMacos,
        text(
          "The search by SHA-256 of the [Systems page](/images/) does the opposite: paste a hash, and it names the image of the catalog that has it. A hash it does not know proves nothing against the file, which may be another version.",
        ),
      ],
    },
    {
      id: "write",
      title: "Have Bonk check it before the write",
      blocks: [
        text(
          "Bonk computes the hash of the file before it touches the drive, and refuses to write when it differs. In the window:",
        ),
        steps(
          'Select the drive, then open "Other image or options...".',
          "Choose the file, then give its SHA-256, or the path or address of `SHA256SUMS`.",
          'Choose "Write and erase this disk". The write starts only if the hash is the right one.',
        ),
        text("On the command line:"),
        VERIFY.write,
        text(
          "`--sha256 <HEX>` takes the hash itself. `--dry-run` in place of `--yes` checks the file and writes nothing. An image of the catalog needs neither option: its hash comes with it.",
        ),
      ],
    },
    {
      id: "signature",
      title: "Check the signature of the hash file",
      blocks: [
        text(
          `Example with Ubuntu, which signs \`SHA256SUMS\` in \`SHA256SUMS.gpg\`. The steps come from Canonical's page [Verify an Ubuntu image](${UBUNTU_CHECK}). On Linux, download the keys and show their fingerprints:`,
        ),
        VERIFY.keys,
        text(
          `The images are signed by the Ubuntu CD Image Automatic Signing Key. Its fingerprint on Canonical's page is \`${UBUNTU_FINGERPRINT}\`; the one shown has to be the same. Then, with the image and both files in the folder:`,
        ),
        VERIFY.signature,
        text(
          "Each publisher has its own files and its own keys: the page of its [system](/images/) links the explanations.",
        ),
      ],
    },
    {
      id: "result",
      title: "Expected result",
      blocks: [
        text(
          "The 64 characters are the same. PowerShell writes them in capitals, the other tools in small letters: the hash is the same.",
        ),
        text(
          "With `SHA256SUMS`, the answer is `ubuntu.iso: OK`. For the signature, `gpgv` answers `Good signature` and names the key.",
        ),
      ],
    },
    {
      id: "errors",
      title: "What can fail",
      blocks: [
        rows(
          [
            "`E3005`",
            "The hash differs, and nothing was written. The download is incomplete or altered, or the hash is that of another version: take both again from the publisher.",
          ],
          [
            "`E3007`",
            "The image is shorter than it declares, as after an interrupted download. Bonk says so even without a hash.",
          ],
          ["`E3001`", "The file cannot be read: wrong path, or missing rights."],
          [
            "`E0001`",
            "`SHA256SUMS` has no line for this file. The hash is looked up under the name of the image: give the file its published name again.",
          ],
        ),
        text("`bonk explain E3005` gives the causes and the remedy of a code."),
      ],
    },
    {
      id: "script",
      title: "In a script",
      blocks: [
        text(
          "`verify.sh` takes the file and the expected SHA-256. It ends with code 0 when they match, 6 when the hash differs or the file cannot be read, and 2 when the second argument is not 64 characters long.",
        ),
        VERIFY.script,
        text("The same for Windows, `verify.ps1`:"),
        VERIFY.scriptWindows,
        text(
          "A script that goes on to write needs neither: `bonk disk write <DISK> ubuntu.iso --sha256 <HEX> --yes --json` makes the same check and ends with code 6 before it touches the drive. `bonk explain` lists every error with its exit code.",
        ),
      ],
    },
  ],
};
