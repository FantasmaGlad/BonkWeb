import { REUSE } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { rows, text } from "../blocks";

export const reuseEn: GuidePageText = {
  title: "Use a bootable USB drive for files again | Bonk",
  description:
    "After a write, a USB drive looks empty, small or unreadable: why it is not broken, and the command that gives it back its full size for files.",
  intro:
    "After a write, the computer can show the drive as empty, smaller than it is, or unreadable. It is not broken: it carries a system, which the computer does not read as files. Three commands make it a drive for files again.",
  parts: [
    {
      id: "why",
      title: "What the computer shows",
      blocks: [
        rows(
          [
            "Empty or unreadable",
            "The drive holds partitions of an installer, in formats that this computer does not open.",
          ],
          [
            "Smaller than it is",
            "Only one partition of the installer is shown, not the rest of the drive.",
          ],
          [
            "Windows offers to format it",
            "Refuse while the drive must still start a PC: formatting would erase the installer.",
          ],
        ),
      ],
    },
    {
      id: "before",
      title: "Before you start",
      blocks: [
        text(
          "Formatting erases the whole drive, the installer included. Finish the installation first, and copy elsewhere the files to keep.",
        ),
        text(
          "The commands are typed in a terminal: PowerShell on Windows, Terminal on macOS and most Linux desktops. On Windows and macOS, the window installs without the `bonk` command: the install script of the [download page](/install/) adds it.",
        ),
      ],
    },
    {
      id: "format",
      title: "Give the drive its full size back",
      blocks: [
        text(
          "Unplug the other USB drives and external disks first. Plug in the drive and note its identifier, in the first column:",
        ),
        REUSE.disks,
        text(
          "Put this identifier in place of `<DISK>`. This command says what would be done, and erases nothing:",
        ),
        REUSE.plan,
        text(
          "The answer does not give the model: check in the list of the first command that this identifier has the model and the size of the drive. Then erase it and format it. `DATA` is the name it will carry:",
        ),
        REUSE.format,
      ],
    },
    {
      id: "result",
      title: "Expected result",
      blocks: [
        text(
          "The drive shows its full size under the name DATA, and takes files. Bonk chose FAT32 up to 32 GiB and exFAT above.",
        ),
        text(
          "FAT32 holds no file of 4 GiB or more. For larger files on a small drive, add `--fs exfat` to the last two commands.",
        ),
      ],
    },
    {
      id: "errors",
      title: "What can fail",
      blocks: [
        rows(
          [
            "`E1003`",
            "No disk has this identifier: the drive was unplugged, or the name is mistyped.",
          ],
          [
            "`E2001`",
            "Bonk refuses this disk, for example because the system runs from it. Check the identifier.",
          ],
          [
            "`E2003`",
            "A program still uses the drive. Close its files and windows, then try again.",
          ],
          ["`E2004`", "`--yes` is missing: Bonk erased nothing and never asks a question."],
          [
            "`E4004`",
            "The system refused the access. Run the command again and accept the request.",
          ],
          [
            "`E7001`",
            "The format failed. Try another port; if the error returns, the drive is worn out.",
          ],
        ),
      ],
    },
  ],
};
