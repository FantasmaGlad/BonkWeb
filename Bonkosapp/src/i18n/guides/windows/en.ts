import { figureEn } from "../../../data/figures/en";
import { RETAIL_PAGE, REVOCATION_PAGE, WINDOWS } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, stepsFrom, text } from "../blocks";

export const windowsEn: GuidePageText = {
  title: "Make a Windows 11 USB installer on Linux or a Mac | Bonk",
  description:
    "Turn a Windows 11, LTSC or Server ISO into an installation drive from Linux or macOS: MBR or GPT, Secure Boot, install.wim over 4 GiB, and a script.",
  intro:
    "Bonk extracts the Windows ISO to a USB drive that starts the installer, from Linux or macOS as from Windows. Copying the bytes of this ISO is not enough: Microsoft makes it for DVD, and such a drive does not start.",
  parts: [
    {
      id: "need",
      title: "What is needed",
      blocks: [
        text(
          "Bonk, from the [download page](/install/). On macOS, the window is in the .dmg, and the command line comes from Homebrew or the install script.",
        ),
        text(
          "A drive larger than the ISO: 16 GB when the ISO exceeds 8 GB, as some recent ones do. The write erases it whole.",
        ),
        text("A Windows ISO, retail or evaluation."),
      ],
    },
    {
      id: "iso",
      title: "Which ISO to take",
      blocks: [
        rows(
          [
            "Retail",
            `The Windows 11 ISO of [Microsoft's page](${RETAIL_PAGE}), for x64 processors. It holds several editions, and the product key chooses one. The same page lists its SHA-256 by language.`,
          ],
          [
            "Evaluation",
            "Windows 11 Enterprise and LTSC for 90 days, Windows Server for 180 days. The catalog has their links, so Bonk downloads them itself.",
          ],
        ),
        text(
          "The [Windows page](/images/windows/) lists the images of the catalog with their SHA-256.",
        ),
      ],
    },
    {
      id: "window",
      title: "Write the drive with the window",
      blocks: [
        steps(
          "Plug in the drive and open Bonk. On macOS, allow the access to removable volumes when the system asks.",
          'Select the drive. For an evaluation, choose Windows in the catalog menu. For a retail ISO, open "Other image or options...", choose the file and paste its SHA-256.',
        ),
        figure(
          figureEn("windows-system"),
          "The open list of systems, searched for windows: evaluations of Windows Server and Windows 11 LTSC, each with its duration.",
          "For an evaluation: type `windows`, then choose the line of the edition.",
        ),
        figure(
          figureEn("windows-file"),
          "The options opened: the field for the path of the ISO, the field for its SHA-256, and the box of the Windows drive, ticked, for an MBR table.",
          'For a retail ISO: "Choose the image..." opens the file, and its SHA-256 goes in the second field.',
        ),
        stepsFrom(
          3,
          'Keep the box "Windows drive: MBR table" ticked, unless the PC that will receive Windows needs GPT.',
          'Choose "Write and erase this disk", then accept the authorization the system asks for.',
        ),
      ],
    },
    {
      id: "command-line",
      title: "Write it from the command line",
      blocks: [
        text("Note the identifier of the drive, then write the ISO with its published hash:"),
        WINDOWS.disks,
        WINDOWS.write,
        text("For an evaluation, take its identifier from the catalog:"),
        WINDOWS.evaluations,
        WINDOWS.image,
        text(
          "Bonk recognizes a Windows ISO by its content and extracts it without an option. `--mode extract` requires it: any other image is then refused.",
        ),
      ],
    },
    {
      id: "table",
      title: "MBR or GPT",
      blocks: [
        rows(
          [
            "MBR",
            "The default. The drive starts in UEFI and in BIOS, up to 2 TiB. An ARM64 image starts in UEFI only.",
          ],
          [
            "GPT",
            "The drive starts in UEFI only. Untick the box in the window, or give `--table gpt`.",
          ],
        ),
        text(
          "This choice is about the installation drive. The table of the internal disk is decided by the Windows installer.",
        ),
      ],
    },
    {
      id: "large-file",
      title: "An install.wim over 4 GiB",
      blocks: [
        text(
          "Bonk formats the drive in FAT32, which holds no file of 4 GiB or more. A larger `install.wim` is split into `install.swm`, `install2.swm` and so on, a format the Windows installer reads. The data is copied without being compressed again, and each file is read back.",
        ),
        text(
          "A solid `install.esd` of 4 GiB or more cannot be split this way: the ISO is refused with E3002. Microsoft's ISO of the same Windows avoids it.",
        ),
      ],
    },
    {
      id: "secure-boot",
      title: "Secure Boot",
      blocks: [
        text(
          "Secure Boot can stay on: the boot loader of the ISO is copied unchanged, with Microsoft's signature. Bonk names its certificate at the end of the write, and in the `secure_boot` field of the JSON result.",
        ),
        text(
          `Three cases lead to a refusal by the computer. A loader signed by Microsoft Windows Production PCA 2011 does not start on a PC that has revoked this certificate. A loader signed by Windows UEFI CA 2023 does not start on a PC whose firmware does not know this certificate. A loader older than the minimum version recorded in the firmware (SVN) does not start either, even signed by Windows UEFI CA 2023: see [Microsoft's page](${REVOCATION_PAGE}). In the first two cases, take an ISO whose loader has the other certificate, or turn Secure Boot off for the installation; in the third, take a more recent ISO.`,
        ),
        text(
          "On a PC where BitLocker encrypts Windows, suspend BitLocker before turning Secure Boot off, and keep the recovery key at hand: Windows can ask for it after a change of Secure Boot.",
        ),
      ],
    },
    {
      id: "result",
      title: "Expected result",
      blocks: [
        text(
          "Bonk gives the size written, says that every file was read back and verified, and names the firmware the drive starts in. Started from the drive, the computer shows the Windows installer.",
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
            "The hash differs from the one given: nothing was written. Microsoft gives one hash for each language.",
          ],
          ["`E3006`", "With `--mode extract`, the file is not a Windows installation ISO."],
          ["`E3003`", "The drive is too small for the files of the ISO."],
          ["`E2004`", "`--yes` is missing: Bonk writes nothing and never asks a question."],
          [
            "`E4004`",
            "The system did not authorize the access to the drive. Run the command again and accept the request.",
          ],
          [
            "`E4002`",
            "A file read back differs from the ISO. Change the port or the reader, then the drive.",
          ],
        ),
      ],
    },
    {
      id: "script",
      title: "In a script",
      blocks: [
        text(
          "`windows-usb.sh` takes the drive, the ISO and its SHA-256. It ends with the code of Bonk: 0 when the drive is written and read back, otherwise the class that `bonk explain` gives. The JSON result holds the table, the firmware, the certificate, and the number of parts of `install.wim` in `wim_parts`.",
        ),
        WINDOWS.script,
        WINDOWS.run,
      ],
    },
  ],
};
