import type { GuidePagesText } from "../../types/guide";
import { androidZh } from "./android/zh";
import { automateZh } from "./automate/zh";
import { reuseZh } from "./reuse/zh";
import { vaultZh } from "./vault/zh";
import { verifyZh } from "./verify/zh";
import { windowsZh } from "./windows/zh";
import { writeZh } from "./write/zh";

export const guidePagesZh: GuidePagesText = {
  "write-usb": writeZh,
  "reuse-usb": reuseZh,
  "windows-usb-linux-mac": windowsZh,
  "bootable-usb-android": androidZh,
  "multiboot-usb": vaultZh,
  "verify-iso": verifyZh,
  automate: automateZh,
};
