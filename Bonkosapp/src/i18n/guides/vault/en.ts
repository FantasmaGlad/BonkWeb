import { figureEn } from "../../../data/figures/en";
import { VAULT } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, text } from "../blocks";

export const vaultEn: GuidePageText = {
  title: "Put several Linux ISOs on one USB drive | Bonk",
  description:
    "Keep several ISO images on one USB drive and choose one from a menu at startup: accepted systems, Secure Boot, BitLocker, window, command line, script.",
  intro:
    "A Bonk vault is a USB drive that keeps ISO images side by side and starts the one chosen in a menu, in BIOS and in UEFI, with Secure Boot turned off. Adding a system copies one file, and the others stay.",
  parts: [
    {
      id: "need",
      title: "What is needed",
      blocks: [
        text(
          "A drive larger than all the images together. The preparation erases it whole; later additions erase nothing.",
        ),
        text(
          "A network connection for the preparation: the GRUB boot loader comes from the signed catalog, and Bonk checks its hash.",
        ),
        text("ISO images of the accepted systems, taken from the catalog or already downloaded."),
      ],
    },
    {
      id: "systems",
      title: "Accepted systems",
      blocks: [
        text(
          "The menu starts the live images of Debian, Ubuntu and Fedora, and of systems built on them, Linux Mint, Arch Linux, Manjaro, Garuda Linux, OpenMandriva, Mageia, antiX and MX Linux. It also starts the Anaconda installer (Fedora, Rocky Linux, AlmaLinux, CentOS Stream) and the Agama installer of openSUSE.",
        ),
        text(
          "GParted and Clonezilla start from the menu too. The Debian netinst installer does not: Bonk refuses it with E7004.",
        ),
        text(
          "Bonk recognizes an image by its content, not by its name, and says before the copy whether the menu can start it:",
        ),
        VAULT.family,
        text(
          "Windows and NixOS do not start from a vault, and each needs a drive of its own: see the [Windows drive](/docs/windows-usb-linux-mac/) and [hybrid mode](/docs/#hybrid).",
        ),
      ],
    },
    {
      id: "secure-boot",
      title: "Secure Boot and BitLocker",
      blocks: [
        text(
          "Turn Secure Boot off in the firmware settings of the computer: Microsoft does not sign the GRUB of the vault.",
        ),
        text(
          "On a PC where BitLocker encrypts Windows, suspend BitLocker first, and keep the recovery key at hand: Windows can ask for it after a change of Secure Boot.",
        ),
      ],
    },
    {
      id: "window",
      title: "With the window",
      blocks: [
        steps(
          'Select the drive, then "Use as a vault (several ISO images)...".',
          'Choose "Prepare as a vault...", read the warning, then "Erase and prepare".',
          'Choose "Add an ISO..." for each image. Bonk checks its family, copies it, then reads it back.',
        ),
        figure(
          figureEn("vault-images"),
          "The vault panel: two images with their size, Clonezilla and GParted, then the buttons to add an ISO, update GRUB and close.",
          "The list shows each image already copied and read back: add as many as the drive holds.",
        ),
        text(
          "The Android app has the same panel. Add the images with Bonk rather than with a file manager: Bonk copies each one in a single piece and records the position some systems need to start.",
        ),
      ],
    },
    {
      id: "command-line",
      title: "On the command line",
      blocks: [
        text("Prepare the drive, which erases it:"),
        VAULT.init,
        text("Add an image of the catalog. Bonk downloads it, checks its hash, then copies it:"),
        VAULT.image,
        text(
          "Or a file already downloaded. `bonk vault add` takes no hash: compare the one of the file with the publisher's first.",
        ),
        VAULT.file,
        text("See what the vault holds:"),
        VAULT.list,
        text(
          "Removing an image, updating GRUB and drives beyond 2 TiB are in the [reference of the vault](/docs/#vault).",
        ),
      ],
    },
    {
      id: "result",
      title: "Expected result",
      blocks: [
        text(
          "`bonk vault list` gives the name and the size of each image. Started from the drive, the computer shows the menu of the vault: choose an image, and its own boot follows.",
        ),
      ],
    },
    {
      id: "errors",
      title: "What can fail",
      blocks: [
        rows(
          [
            "`E7004`",
            "The menu cannot start this ISO. Write it on a drive of its own with `bonk disk write`.",
          ],
          [
            "`E7005`",
            "No free space in one piece is as large as the ISO. Remove an image, or prepare a larger drive.",
          ],
          ["`E7006`", "An ISO of this name is already on the vault."],
          [
            "`E7003`",
            "The drive is not a vault, or its volume is damaged. `bonk vault init` prepares it, and erases it.",
          ],
          [
            "`E3009`",
            "The catalog cannot be read, so GRUB cannot be fetched. `bonk network check` shows the route in use.",
          ],
        ),
      ],
    },
    {
      id: "script",
      title: "In a script",
      blocks: [
        text(
          "`vault.sh` takes the drive, then the identifiers of the catalog images. It first downloads each image and checks its hash, then erases the drive and adds the images. It stops at the first error with the code of Bonk; the JSON results stay in the folder. Code 0 means that every image was copied and read back.",
        ),
        VAULT.script,
        VAULT.run,
      ],
    },
  ],
};
