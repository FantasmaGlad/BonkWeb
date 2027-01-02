import type { GuidePagesText } from "../../types/guide";
import { androidHi } from "./android/hi";
import { automateHi } from "./automate/hi";
import { reuseHi } from "./reuse/hi";
import { vaultHi } from "./vault/hi";
import { verifyHi } from "./verify/hi";
import { windowsHi } from "./windows/hi";
import { writeHi } from "./write/hi";

export const guidePagesHi: GuidePagesText = {
  "write-usb": writeHi,
  "reuse-usb": reuseHi,
  "windows-usb-linux-mac": windowsHi,
  "bootable-usb-android": androidHi,
  "multiboot-usb": vaultHi,
  "verify-iso": verifyHi,
  automate: automateHi,
};
