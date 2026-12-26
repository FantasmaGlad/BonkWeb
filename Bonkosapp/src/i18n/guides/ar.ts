import type { GuidePagesText } from "../../types/guide";
import { androidAr } from "./android/ar";
import { vaultAr } from "./vault/ar";
import { verifyAr } from "./verify/ar";
import { windowsAr } from "./windows/ar";

export const guidePagesAr: GuidePagesText = {
  "verify-iso": verifyAr,
  "bootable-usb-android": androidAr,
  "windows-usb-linux-mac": windowsAr,
  "multiboot-usb": vaultAr,
};
