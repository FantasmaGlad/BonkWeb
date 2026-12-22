import type { Guide } from "../../types/guide";
import { burnEn } from "./burn/en";
import { releaseEn } from "./release/en";

export const guidesEn: readonly Guide[] = [
  {
    id: "start",
    title: "Before you start",
    summary: "What Bonk does, and what it needs.",
    blocks: [
      {
        kind: "text",
        text: "Bonk writes a bootable image to a USB drive or an SD card: a Linux, BSD or Windows installer, a live system, a rescue tool. On Linux and Android, it also [burns discs](/docs/#burn). Writing erases the whole drive: copy what you want to keep first.",
      },
      {
        kind: "text",
        text: "Get Bonk from the [download page](/install/). One program carries the window and the `bonk` command on Linux, FreeBSD, Windows and macOS; on Android, the Bonk app writes the drive. Images come from the [catalog](/images/): official links and SHA-256 hashes, read every day from each publisher.",
      },
      {
        kind: "text",
        text: "You need a drive at least as large as the image, and a network connection unless the image is already on this computer. Bonk asks the system for the right to write to a disk when it needs it.",
      },
    ],
  },
  {
    id: "window",
    title: "Write a drive with the window",
    summary: "Choose a drive, then an image, then confirm.",
    blocks: [
      {
        kind: "steps",
        items: [
          "Plug in the drive and open Bonk. The list shows the drives Bonk can write to; the disk your system runs from is never among them.",
          'Select the drive, then choose a system in the catalog menu. For a file of this computer or an https:// address, open "Other image or options..." instead.',
          "For a file or an address, give the publisher's SHA-256 hash, or the path or address of its SHA256SUMS file: Bonk checks it before touching the drive. An address requires it.",
          'Read the summary: the image, the drive and the warning. The button "Write and erase this disk" becomes active three seconds after the image is chosen, and again after each change of image.',
          "Bonk writes, then reads the drive back. When it is done, the drive is written and verified.",
        ],
      },
      {
        kind: "text",
        text: 'Once a drive is selected, the catalog keeps the images that start from it. The filter "Whole list" also shows the others, each with its reason and the button "Write anyway", which writes the bytes as they are: the drive may not start. The Android app has the same filter.',
      },
      {
        kind: "text",
        text: 'The "Catalog" button lists every system. "Incognito" sends Bonk\'s network traffic through Tor, once Tor Browser, Orbot or the tor service is running.',
      },
    ],
  },
  {
    id: "command-line",
    title: "Write from the command line",
    summary: "Three commands from a blank drive to a written one.",
    blocks: [
      {
        kind: "text",
        text: "List the drives and note the stable identifier of yours, written `<DISK>` below.",
      },
      { kind: "command", value: "bonk disk list" },
      {
        kind: "text",
        text: "Find an image in the catalog and note its identifier, written `<ID>` below.",
      },
      { kind: "command", value: "bonk catalog list --search ubuntu" },
      {
        kind: "text",
        text: "`bonk catalog list --for <DISK>` keeps the images that start from this drive; with the identifier of an optical drive, those that burn to its disc and fit on it. `--anyway` writes an image of the catalog that does not start from a drive, its bytes as they are.",
      },
      { kind: "text", text: "Write it. The link and the hash come from the signed catalog." },
      { kind: "command", value: "bonk disk write <DISK> --image <ID> --yes" },
      {
        kind: "text",
        text: "Without `--yes` Bonk writes nothing: it never asks a question, so a script cannot hang on one. `--dry-run` describes what would be done, without writing.",
      },
      {
        kind: "text",
        text: "A file or an https:// address works too; the format is detected from the content: .img, .iso, .gz, .xz, .zst, .bz2, .zip, .7z, .vhd, .vhdx, .qcow2, .vmdk. `--entry` names the image in a .zip or .7z archive that holds several. Give the published hash with `--sha256`, or the publisher's checksum file with `--sha256-file`.",
      },
      { kind: "command", value: "bonk disk write <DISK> ubuntu.iso --sha256 <HEX> --yes" },
      {
        kind: "text",
        text: "Every command and option is in the [command reference](/commands/).",
      },
    ],
  },
  {
    id: "verify",
    title: "Check a drive or a disc",
    summary: "Read back after writing, or compare later.",
    blocks: [
      {
        kind: "text",
        text: "After a write, Bonk reads the drive back and compares it with the image. A Windows drive is always read back file by file; for other images, `--no-verify` skips the read-back.",
      },
      {
        kind: "text",
        text: "To compare a drive with an image later, without writing anything:",
      },
      { kind: "command", value: "bonk disk verify <DISK> ubuntu.iso" },
      {
        kind: "text",
        text: "With the identifier of an optical drive, on Linux and in Termux, the same command compares the disc: with a file, or with the size and SHA-256 that the signed catalog gives for an image, without downloading it. The image must be published as an ISO file.",
      },
      { kind: "command", value: "bonk disk verify <DRIVE> --image <ID>" },
      {
        kind: "text",
        text: "A disc or a drive that differs is reported with E4002.",
      },
      {
        kind: "text",
        text: "An image carries its backup partition table at its own end, not at the end of a larger drive. Bonk repairs it after writing; `bonk disk repair-gpt <DISK> --dry-run` says whether a drive needs it.",
      },
    ],
  },
  {
    id: "windows",
    title: "Windows installation images",
    summary: "Extracted to a drive that boots, or refused.",
    blocks: [
      {
        kind: "text",
        text: "Bonk analyzes each image before writing. A Windows ISO is extracted to a drive the computer can start from; an image that would not boot from a drive is refused.",
      },
      {
        kind: "text",
        text: 'In the window, the box "Windows drive: MBR table" gives a drive that boots in BIOS and UEFI, up to 2 TiB; unchecked, the table is GPT and the drive boots in UEFI only. On the command line, `--table` makes the same choice.',
      },
      {
        kind: "text",
        text: 'To write the bytes of an image as they are, without this check, tick "Write the bytes as they are" in the window, or give `--mode raw`.',
      },
    ],
  },
  {
    id: "hybrid",
    title: "Images made for DVD only",
    summary: "Hybrid mode makes them start from a drive, in UEFI.",
    blocks: [
      {
        kind: "text",
        text: "Some ISO images start from a DVD and not from a drive. Bonk writes them in hybrid mode: the image as published, then an MBR that names its EFI boot image. The drive starts in UEFI only. The images of the catalog that need this mode get it without an option; for a file, ask for it:",
      },
      { kind: "command", value: "bonk disk write <DISK> image.iso --mode hybrid --yes" },
      {
        kind: "text",
        text: "An ISO without an EFI boot image cannot be made hybrid and is refused, E3006.",
      },
    ],
  },
  {
    id: "vault",
    title: "Several systems on one drive",
    summary: "The vault keeps ISO images side by side and starts them from a menu.",
    blocks: [
      {
        kind: "text",
        text: "A vault starts in BIOS and UEFI with Secure Boot turned off. On a Windows PC encrypted with BitLocker, suspend BitLocker before changing Secure Boot.",
      },
      {
        kind: "text",
        text: "Prepare the drive. This erases it and creates an exFAT data partition and an EFI boot partition; the default MBR table boots drives up to 2 TiB, `--table gpt` is needed beyond.",
      },
      { kind: "command", value: "bonk vault init <DISK> --yes" },
      {
        kind: "text",
        text: "Add an ISO. Bonk checks that the menu can start it, copies it in one piece and reads it back. `bonk disk info debian.iso` names the family of an image; `--image <ID>` takes it from the catalog instead.",
      },
      { kind: "command", value: "bonk vault add <DISK> debian.iso --yes" },
      { kind: "text", text: "`bonk vault list <DISK>` lists the ISO images of the vault." },
      { kind: "text", text: "`bonk vault remove <DISK> <NAME> --yes` removes one." },
      {
        kind: "text",
        text: "`bonk vault update <DISK> --yes` replaces GRUB and the menu with those of the catalog when they differ; the ISO images stay.",
      },
    ],
  },
  {
    id: "format",
    title: "Use a drive for files again",
    summary: "Give the drive back its full size.",
    blocks: [
      {
        kind: "text",
        text: "After a system image, a drive no longer shows its full size. `bonk format` gives it a partition table, one partition and a file system: FAT32 up to 32 GiB, exFAT above.",
      },
      { kind: "command", value: "bonk format <DISK> --label DATA --yes" },
    ],
  },
  burnEn,
  {
    id: "backup",
    title: "Copy a drive or a disc to a file",
    summary: "A raw image, read back after the copy.",
    blocks: [
      {
        kind: "text",
        text: "`bonk backup` copies a whole drive to a raw image file as large as the drive, then reads the file back. It writes nothing to the drive and never replaces an existing file. Unmount the drive first: a file changed during the copy makes the image inconsistent.",
      },
      { kind: "command", value: "bonk backup <DISK> drive.img" },
      {
        kind: "text",
        text: "With the identifier of an optical drive, on Linux and in Termux, it copies the disc:",
      },
      { kind: "command", value: "bonk backup <DRIVE> disc.iso" },
      {
        kind: "text",
        text: "`bonk hash disc.iso` gives the SHA-256, SHA-512, SHA-1 and MD5 of a file, to compare with those its publisher lists. A compressed image is hashed as it is stored.",
      },
    ],
  },
  {
    id: "safety",
    title: "What Bonk refuses",
    summary: "The rules no option can bypass, and the ones that need one.",
    blocks: [
      {
        kind: "text",
        text: "Bonk never writes to the disk the system runs from: the safety filter always wins, `--force` included. Another internal disk needs `--show-internal`, and the warning is then stronger.",
      },
      {
        kind: "text",
        text: "Nothing is written without confirmation: the window waits three seconds, the command line needs `--yes`.",
      },
      {
        kind: "text",
        text: "An image whose hash differs from the published one is refused before the drive is touched, and so is a catalog without a valid signature, wherever it comes from.",
      },
      {
        kind: "text",
        text: "A proxy or Tor that does not answer stops the connection: Bonk never goes around it.",
      },
    ],
  },
  {
    id: "network",
    title: "Proxy and Tor",
    summary: "Send all traffic through a proxy or through Tor.",
    blocks: [
      {
        kind: "text",
        text: "Bonk can send all its traffic through a proxy: `socks5h://`, `http://` or `https://`, with a user and a password if needed. The proxy resolves the names, so a proxy that only reaches IPv6 still works. If the proxy does not answer, Bonk stops with an error and nothing goes out directly.",
      },
      {
        kind: "text",
        text: 'In the window or the Android app, open "Settings", then "Proxy relay": type the address, the user and the password, "Test", then "Save". "Pause" connects directly and keeps the address until "Resume"; "Remove" forgets it. While "Incognito" uses Tor, the proxy waits.',
      },
      {
        kind: "text",
        text: "On the command line, save it once. Bonk reads the address from standard input, never from a terminal, so the password stays out of the shell history: write it in a file only you can read.",
      },
      { kind: "command", value: "bonk config set proxy < proxy.txt" },
      {
        kind: "text",
        text: "`--proxy` applies to one command and the `BONK_PROXY` variable to a session; both come before the saved setting, pause included. To connect directly without forgetting the proxy:",
      },
      { kind: "command", value: "bonk config set network.proxy_paused true" },
      {
        kind: "text",
        text: "`bonk network check` shows the route in use and reaches the catalog through it; `bonk config reset proxy` removes the proxy.",
      },
      {
        kind: "text",
        text: 'Tor: "Incognito" uses Tor once it runs: Tor Browser or the tor service in the window, Orbot in the Android app. On the command line, give Tor as a proxy, for example `socks5h://127.0.0.1:9050`.',
      },
    ],
  },
  {
    id: "systems",
    title: "Notes by system",
    summary: "Permissions and setup that depend on the computer.",
    blocks: [
      {
        kind: "text",
        text: "Linux and Windows: writing a drive asks the system for authorization; installing the command line alone does not need administrator rights. On Linux, the computer does not go to sleep during a write, a burn or an addition to a vault.",
      },
      {
        kind: "text",
        text: "macOS: allow Bonk to access removable volumes when the system asks. The .dmg holds the window app; the command line comes from Homebrew or the install script.",
      },
      {
        kind: "text",
        text: "FreeBSD: Bonk installs as root through pkg, from Bonk's signed repository. Writing a drive is done from the command line, as root: run `bonk disk write` through doas or sudo.",
      },
      {
        kind: "text",
        text: "Android: the Bonk app writes the drive or burns the disc. In Termux, the command line works without root, with the Termux:API app from the same source as Termux.",
      },
      {
        kind: "text",
        text: "Chromebook: in the Linux development environment, enable the drive for Linux first (ChromeOS settings, Linux development environment, Manage USB devices). A drive goes to one environment at a time: for the Android app, share it with Google Play Store instead.",
      },
    ],
  },
  releaseEn,
  {
    id: "problems",
    title: "When something goes wrong",
    summary: "Error codes, missing drives, and reports.",
    blocks: [
      {
        kind: "text",
        text: "Every error has a code: `bonk explain E1003` explains one, `bonk explain` lists them all.",
      },
      {
        kind: "text",
        text: "A drive is missing from the list: `bonk disk list --all` also shows the excluded disks, with the reason.",
      },
      {
        kind: "text",
        text: "`bonk capabilities` says what this computer allows, and why not the rest.",
      },
      {
        kind: "text",
        text: "`bonk diagnose --output report.json` writes a support report; serial numbers and the user name are hidden by default. Attach it to an issue on [GitHub](https://github.com/FantasmaGlad/Bonk/issues).",
      },
      {
        kind: "text",
        text: "A security flaw is reported privately, never in a public issue: see [security.bonk-os.app](https://security.bonk-os.app).",
      },
    ],
  },
];
