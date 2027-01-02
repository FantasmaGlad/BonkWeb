import { figureEn } from "../../../data/figures/en";
import {
  ADVANCED_STARTUP_PAGE,
  NOVO_PAGE,
  OPEN_APP_PAGE,
  SECURE_BOOT_PAGE,
  THIRD_PARTY_CA_PAGE,
} from "../../../data/makerPages";
import type { GuidePageText, GuidePart } from "../../../types/guide";
import { bootKeys, figure, rows, steps, text } from "../blocks";

const PREPARE: readonly GuidePart[] = [
  {
    id: "need",
    title: "Before you start",
    blocks: [
      text(
        "A USB drive at least as large as the system: 8 GB holds most of them, 16 GB nearly all, a recent Windows included. Writing erases the whole drive: copy its files elsewhere first.",
      ),
      text(
        "A computer with a network connection. Bonk downloads the system from its publisher and checks it.",
      ),
    ],
  },
  {
    id: "install",
    title: "1. Install Bonk",
    blocks: [
      text(
        "Open the [download page](/install/) on this computer, take the file of its system and open it.",
      ),
      rows(
        [
          "Windows",
          "Open the .exe file, then find Bonk in the Start menu. SmartScreen can hold a file that it rarely sees: its details show the button that runs it all the same.",
        ],
        [
          "macOS",
          `Open the .dmg file, then drag Bonk to the Applications folder. If macOS holds it the first time, allow it in the system settings, under Privacy & Security ([page of Apple](${OPEN_APP_PAGE})).`,
        ],
        [
          "Linux",
          "Open the .deb or .rpm file, or type the command that the page gives for your package manager.",
        ],
        [
          "Android",
          "A phone writes the drive too: see the [page on Android](/docs/bootable-usb-android/).",
        ],
      ),
      text(
        "Allow only a file that comes from this site. The guide says how to [check its signature](/docs/#release).",
      ),
    ],
  },
];

const CHOOSE: readonly GuidePart[] = [
  {
    id: "drive",
    title: "2. Choose the drive",
    blocks: [
      text(
        "Unplug the other USB drives and external disks first. Plug in the drive, open Bonk, then select the drive in the list.",
      ),
      figure(
        figureEn("write-drive"),
        "The window of Bonk: one USB drive of 15.7 GB in the list, selected, with its name and its size.",
        "Select the line whose name and size are those of the drive.",
      ),
      rows(
        [
          "What appears",
          'The panel "WRITE AN IMAGE TO THIS DISK" opens beside the list. The disk of the system is never offered.',
        ],
        [
          "Several drives in the list",
          "Unplug the drive to write: its line disappears within a few seconds. Plug it in again and select the line that comes back.",
        ],
        [
          "Two identical drives",
          "Plug in only the one to erase: the list shows the same name and the same size for both.",
        ],
        [
          "No drive in the list",
          "Try another port of the computer, without a hub. On macOS, allow the access to removable volumes.",
        ],
      ),
    ],
  },
  {
    id: "system",
    title: "3. Choose the system",
    blocks: [
      text(
        'Open "Choose a system...", type a name, then choose a line. In the picture, `netinst` finds the installers of Debian. The search of the window does not read the version: type `debian`, not `Debian 13`.',
      ),
      figure(
        figureEn("write-system"),
        'The open list of systems: "netinst" in the search field, then the images that match, each with its name and its version.',
        'For a PC with an Intel or AMD processor, take "Debian 13.8.0 netinst" here, not the first line.',
      ),
      rows(
        [
          "Which line to take",
          "For a PC with an Intel or AMD processor, a line without a processor name. Leave out the `mac-netinst` lines: they carry no processor name, but do not start on every PC. `aarch64` is for ARM64 computers, `riscv64` for RISC-V, `i686` for 32-bit PCs.",
        ],
        [
          "What `netinst` means",
          "An installer that fetches the rest of the system from the network during the installation.",
        ],
        [
          "The list stays empty",
          "Shorten the search. If no system shows at all, the computer does not reach the network.",
        ],
      ),
    ],
  },
  {
    id: "summary",
    title: "4. Read the summary",
    blocks: [
      text(
        "Check the image, then the disk to erase: its name and its size must be those of the drive.",
      ),
      figure(
        figureEn("write-summary"),
        "The summary: the disk to erase, the warning that all its data will be lost, and the active button that starts the write.",
        "Last check: after the button, the files of this drive are lost.",
      ),
      rows(
        [
          "What appears",
          'The button "Write and erase this disk" counts three seconds, then becomes active.',
        ],
        [
          "It is not the right drive",
          "Select another line of the list. Nothing is written before the button.",
        ],
        [
          "A line about Secure Boot",
          "It says which PCs accept this drive. The last part of this page says what to do if one refuses it.",
        ],
      ),
    ],
  },
];

const WRITE: readonly GuidePart[] = [
  {
    id: "write",
    title: "5. Write",
    blocks: [
      text(
        'Choose "Write and erase this disk". The system can ask for your password: it protects the disks, and Bonk needs its permission.',
      ),
      figure(
        figureEn("write-progress"),
        "The write in progress: the amount written, the total, the speed and a button to cancel.",
        "Leave the drive plugged in while the bar moves.",
      ),
      rows(
        [
          "What appears",
          'First "Download", then "Checking the image", then "Writing" with the amount written.',
        ],
        [
          "`E3008`",
          "The download stopped. Start again: it resumes where it stopped, and the drive is untouched.",
        ],
        ["`E4004`", "The permission was refused. Start again and accept the request."],
        [
          "`E4001`",
          "The write stopped, for example because the drive was unplugged. Write the drive again whole.",
        ],
      ),
    ],
  },
  {
    id: "check",
    title: "6. Wait for the check",
    blocks: [
      text(
        "Bonk reads back everything it wrote, not the whole drive, and compares it with the image. There is nothing to do.",
      ),
      figure(
        figureEn("write-verify"),
        "The check in progress: the amount read back, the total, the speed and a button to cancel.",
        "The write is over, the check is not: do not unplug the drive.",
      ),
      rows([
        "`E4002`",
        "The drive does not hold what was written. Write again on another port, without a hub. If the error returns, the drive is worn out: take another one.",
      ]),
    ],
  },
  {
    id: "done",
    title: "7. Take the drive",
    blocks: [
      text('When "WRITE FINISHED" appears, close the message and unplug the drive.'),
      figure(
        figureEn("write-done"),
        "The result: the write is finished, the drive was read back and verified.",
        "The drive is ready.",
      ),
      rows([
        "The computer calls the drive empty or unreadable",
        "This is expected, and the drive is good. If Windows offers to format it, refuse: formatting would erase the installer. See the page on [using the drive for files again](/docs/reuse-usb/).",
      ]),
    ],
  },
];

const START: readonly GuidePart[] = [
  {
    id: "boot",
    title: "8. Start the PC on the drive",
    blocks: [
      steps(
        "Save your work, then shut down the PC that will receive the system.",
        "Plug the drive into it, directly, without a hub.",
        "Turn it on and press the key of its boot menu at once, several times.",
        "In the menu, choose the USB drive. If two lines name it, take the one that starts with UEFI.",
      ),
      bootKeys(
        {
          acer: ["Acer", "`F12`, once this menu is enabled in the settings opened by `F2`."],
          apple: ["Apple, Mac with an Intel processor", "`Option`, held down."],
          asusLaptop: ["ASUS, laptop", "`Esc`, held down before the power button is pressed."],
          asusBoard: ["ASUS, motherboard", "`F8`."],
          dell: ["Dell", "`F12`."],
          gigabyte: ["Gigabyte, motherboard", "`F12`."],
          hp: ["HP", "`Esc`, then `F9`."],
          lenovo: [
            "Lenovo",
            `\`F12\`, or \`Fn\` and \`F12\` together. On an IdeaPad turned off, the small Novo button opens a menu that also leads to it ([page on this button](${NOVO_PAGE})).`,
          ],
          msiBoard: ["MSI, motherboard", "`F11`."],
          surface: [
            "Microsoft Surface",
            "Hold the volume-down button, press the power button, and release the first when dots turn under the logo.",
          ],
        },
        "Page of {brand}",
      ),
      text(
        "For another brand, the manual of the PC or its first screen names the key of the boot menu.",
      ),
      text(
        `Without a key, Windows can also restart on a USB device: its settings, under System, then Recovery, open the advanced startup ([page of Microsoft](${ADVANCED_STARTUP_PAGE})).`,
      ),
      text(
        "The boot menu counts for one start: the usual order of the disks stays as it was. If you changed that order in the firmware settings instead, put the internal disk back first after the installation. Otherwise the installer opens again at each start.",
      ),
    ],
  },
  {
    id: "refused",
    title: "If the PC does not start on the drive",
    blocks: [
      rows(
        [
          "The usual system opens",
          "The key came too late. Shut the PC down completely, then press the key as soon as it turns on.",
        ],
        [
          "The drive is not in the menu",
          "Try another port of the PC. A drive written for another processor does not appear either: check the line chosen at point 3.",
        ],
        [
          "A message about Secure Boot, or a security violation",
          `This PC does not trust the signature of the system. Some PCs have a setting that accepts the third-party certificate of Microsoft ([example of Lenovo](${THIRD_PARTY_CA_PAGE})). Otherwise, turn Secure Boot off for the installation ([page of Microsoft](${SECURE_BOOT_PAGE})), then turn it back on if the installed system starts with it.`,
        ],
      ),
      text(
        "On a PC where BitLocker encrypts Windows, suspend BitLocker before changing Secure Boot, and keep the recovery key at hand: Windows can ask for it afterwards.",
      ),
    ],
  },
];

export const writeEn: GuidePageText = {
  title: "Make a bootable USB drive, one picture per step | Bonk",
  description:
    "A first installation drive, with a picture for each step: choose the drive, choose the system, read the summary, write, then start the PC on it. No command.",
  intro:
    "From an empty USB drive to a PC that starts on it. Each step gives one action, what appears then, and what to do when something else appears. No command is needed.",
  parts: [...PREPARE, ...CHOOSE, ...WRITE, ...START],
};
