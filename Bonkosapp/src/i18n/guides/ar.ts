import type { GuidePagesText } from "../../types/guide";
import { androidAr } from "./android/ar";
import { automateAr } from "./automate/ar";
import { reuseAr } from "./reuse/ar";
import { vaultAr } from "./vault/ar";
import { verifyAr } from "./verify/ar";
import { windowsAr } from "./windows/ar";
import { writeAr } from "./write/ar";

export const guidePagesAr: GuidePagesText = {
  "write-usb": writeAr,
  "reuse-usb": reuseAr,
  "windows-usb-linux-mac": windowsAr,
  "bootable-usb-android": androidAr,
  "multiboot-usb": vaultAr,
  "verify-iso": verifyAr,
  automate: automateAr,
};
