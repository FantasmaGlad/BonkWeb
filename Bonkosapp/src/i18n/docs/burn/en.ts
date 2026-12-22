import { TERMUX_BURN, TERMUX_DEVICES } from "../../../data/termux";
import type { Guide } from "../../../types/guide";

export const burnEn: Guide = {
  id: "burn",
  title: "Burn a CD, DVD or BD",
  summary: "On Linux, and on Android with a USB burner.",
  blocks: [
    {
      kind: "text",
      text: "Bonk burns an image to a disc, then reads the disc back and compares it with the image. Linux does it in the window and on the command line, Android in the Bonk app and in Termux. An interrupted burn leaves a write-once disc unusable.",
    },
    {
      kind: "steps",
      items: [
        "Insert the disc and open Bonk. The window lists the burners after the disks, each with the disc it holds; the app lists the USB burner once Android gives access to it.",
        'Select the burner, then choose a system in the catalog menu, which keeps the images that fit on the disc. For a file of this device, open "Other image or options..." instead; an https:// address is refused.',
        'Read the summary and the warning. The button "Burn this disc" becomes active three seconds after the image is chosen.',
        "Bonk burns the disc, then reads it back.",
      ],
    },
    {
      kind: "text",
      text: "On the command line, `bonk list` shows the optical drives after the disks, with the kind, the state and the volume name of the disc each one holds. Note the stable identifier of yours, written `<DRIVE>` below. `--image` downloads an image of the catalog, checks it, then burns it:",
    },
    { kind: "command", value: "bonk burn <DRIVE> --image <ID> --yes" },
    { kind: "text", text: "A file works too, checked against its published hash before the burn:" },
    { kind: "command", value: "bonk burn <DRIVE> debian.iso --sha256 <HEX> --yes" },
    {
      kind: "text",
      text: "Without `--yes` Bonk burns nothing. `--dry-run` checks the drive, the disc and the image, without writing.",
    },
    {
      kind: "text",
      text: "`--erase` erases a rewritable CD-RW or DVD-RW that holds data, then burns it. DVD+RW, DVD-RAM, BD-RE and DVD-RW in restricted overwrite mode are overwritten without this option.",
    },
    {
      kind: "text",
      text: "`--test` runs the whole burn with the laser off and writes nothing. It takes a blank CD-R, CD-RW or DVD-R, for a single copy and without `--erase`.",
    },
    {
      kind: "text",
      text: "`--speed 4` asks the drive for 4x; without it, the drive chooses. `--copies 3` burns three discs: after each one, the tray opens and Bonk waits for the next blank disc. `--no-verify` skips the read-back.",
    },
    {
      kind: "text",
      text: 'The window and the app show the erase box in the burn panel, and the other options under "Other image or options...".',
    },
    {
      kind: "text",
      text: "In Termux, `termux-usb` gives the path of the burner, then runs Bonk with access to it:",
    },
    { kind: "command", value: TERMUX_DEVICES },
    { kind: "command", value: TERMUX_BURN },
    {
      kind: "text",
      text: "Termux does not keep the phone awake: run `termux-wake-lock` before the burn and `termux-wake-unlock` after it.",
    },
    {
      kind: "text",
      text: "Refused before any write: a drive without a disc, a pressed disc or a kind Bonk does not burn, a disc already written, a rewritable disc that holds data without `--erase` (E2006), and an image larger than the disc (E3003). An image of the catalog that is not a disc image is refused too; `--anyway` burns its bytes as a file, and the disc may not start.",
    },
  ],
};
