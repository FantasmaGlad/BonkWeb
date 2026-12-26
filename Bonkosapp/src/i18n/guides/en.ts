import type { GuidePagesText } from "../../types/guide";
import { androidEn } from "./android/en";
import { vaultEn } from "./vault/en";
import { verifyEn } from "./verify/en";
import { windowsEn } from "./windows/en";

export const guidePagesEn: GuidePagesText = {
  "verify-iso": verifyEn,
  "bootable-usb-android": androidEn,
  "windows-usb-linux-mac": windowsEn,
  "multiboot-usb": vaultEn,
};
