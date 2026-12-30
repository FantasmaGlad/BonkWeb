import { figureEn } from "../../../data/figures/en";
import { ANDROID } from "../../../data/guideCommands";
import type { GuidePageText } from "../../../types/guide";
import { figure, rows, steps, stepsFrom, text } from "../blocks";

export const androidEn: GuidePageText = {
  title: "Make a bootable USB drive from an Android phone | Bonk",
  description:
    "Write a Linux or Windows installation drive from an Android phone or tablet, with a USB adapter and without root: the Bonk app, or Termux for scripts.",
  intro:
    "The Bonk app writes a bootable image to a USB drive plugged into an Android phone or tablet, without root and without a computer. It downloads the image from its publisher, checks its SHA-256, writes it, then reads the drive back.",
  parts: [
    {
      id: "need",
      title: "What is needed",
      blocks: [
        text(
          "Android 8.0 or later, on an ARM64 or x86_64 device whose USB port accepts accessories (USB host, also called OTG).",
        ),
        text(
          "The Bonk app, from the [download page](/install/), and an adapter if the drive does not fit the port. An SD card goes through a USB reader.",
        ),
        text(
          "A drive at least as large as the image. The write erases it whole: copy what it holds first.",
        ),
      ],
    },
    {
      id: "app",
      title: "Write the drive with the app",
      blocks: [
        steps(
          "Plug the drive into the phone and open Bonk.",
          'Choose "Allow access", then accept the request of Android. Bonk reads only the drives allowed this way.',
          "Select the drive, then choose a system in the catalog menu: the link and the hash come with it.",
        ),
        figure(
          figureEn("android-system"),
          "The catalog of the app open on Debian: each image with its version, a button to download it and a button to write it.",
          'The "Catalog" button also leads there: "Write this image" chooses the image of its card.',
        ),
        stepsFrom(
          4,
          'For a file of the phone or an https:// address, open "Other image or options..." instead and give the publisher\'s SHA-256. An address requires it.',
          'Read the summary, then choose "Write and erase this disk". The button becomes active three seconds after the image is chosen.',
        ),
        figure(
          figureEn("android-write"),
          "The summary on the phone: the image, the disk to erase, the warning that all its data will be lost and the button that starts the write.",
          "The name and the size must be those of the drive plugged into the phone.",
        ),
        stepsFrom(
          6,
          "Leave the drive plugged in until the result. Another app can be used meanwhile.",
        ),
        figure(
          figureEn("android-progress"),
          "The write in progress on the phone: the amount written, the speed, the bar and a button to cancel.",
          "The drive stays plugged in, even when another app is open.",
        ),
        text(
          "A Windows ISO is extracted from the phone as it is from a computer: the page on the [Windows drive](/docs/windows-usb-linux-mac/) says which ISO to take. On a Chromebook, share the drive with Google Play Store first.",
        ),
      ],
    },
    {
      id: "termux",
      title: "Write it from the command line, in Termux",
      blocks: [
        text(
          "The `bonk` command runs in Termux without root, with the Termux:API app from the same source as Termux. The [download page](/install/) gives its installation. Find the path of the drive:",
        ),
        ANDROID.devices,
        text(
          "`termux-usb` asks Android for access, then runs Bonk with it. Note the identifier of the drive, then write an image of the catalog, whose identifier `<ID>` is given by `bonk catalog list`:",
        ),
        ANDROID.list,
        ANDROID.write,
        text(
          "Termux does not keep the phone awake: run `termux-wake-lock` before a write and `termux-wake-unlock` after it.",
        ),
      ],
    },
    {
      id: "result",
      title: "Expected result",
      blocks: [
        text(
          "Bonk gives the size written and says that the drive was read back and verified. Plug the drive into the computer, open its boot menu when it starts, and choose the drive.",
        ),
        figure(
          figureEn("android-result"),
          "The result on the phone: the write is finished, the drive was read back and verified.",
          "The drive can be unplugged.",
        ),
      ],
    },
    {
      id: "errors",
      title: "What can fail",
      blocks: [
        rows(
          [
            "No drive in the list",
            "Access was refused, the adapter carries no data, or the port accepts no accessory. Unplug the drive, plug it in again and allow the access.",
          ],
          [
            "`E1003`",
            "The drive is no longer at this path: it was unplugged. In Termux, `termux-usb -l` gives the new one, and the identifier changes with it.",
          ],
          ["`E3003`", "The image, once decompressed, is larger than the drive."],
          ["`E3005`", "The hash differs: nothing was written. Download the image again."],
          [
            "`E4001`",
            "The write was interrupted, for example by an unplugged adapter. Write the drive again whole.",
          ],
          [
            "`E4002`",
            "The drive read back differs from the image. Try again without a hub or with another adapter, then with another drive.",
          ],
        ),
      ],
    },
    {
      id: "script",
      title: "In a script",
      blocks: [
        text(
          "`write.sh` writes to the drive that `termux-usb` hands over, and writes nothing when the list does not hold exactly one drive. It keeps the result in `result.json`, and reads the list with `jq`:",
        ),
        ANDROID.jq,
        ANDROID.script,
        text(
          "`phone.sh`, in the same folder, takes the path of the drive and the identifier of an image. It keeps the phone awake and ends with the code of Bonk: 0 when the drive is written and read back, otherwise the class that `bonk explain` gives. If Android refuses the access, the code is 1.",
        ),
        ANDROID.launcher,
        ANDROID.run,
      ],
    },
  ],
};
