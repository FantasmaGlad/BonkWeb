import type { GuidePagesText } from "../../types/guide";
import { androidEn } from "./android/en";
import { automateEn } from "./automate/en";
import { reuseEn } from "./reuse/en";
import { vaultEn } from "./vault/en";
import { verifyEn } from "./verify/en";
import { windowsEn } from "./windows/en";
import { writeEn } from "./write/en";

export const guidePagesEn: GuidePagesText = {
  "write-usb": writeEn,
  "reuse-usb": reuseEn,
  "windows-usb-linux-mac": windowsEn,
  "bootable-usb-android": androidEn,
  "multiboot-usb": vaultEn,
  "verify-iso": verifyEn,
  automate: automateEn,
};
