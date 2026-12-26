import type { GuidePagesText } from "../../types/guide";
import { androidHi } from "./android/hi";
import { vaultHi } from "./vault/hi";
import { verifyHi } from "./verify/hi";
import { windowsHi } from "./windows/hi";

export const guidePagesHi: GuidePagesText = {
  "verify-iso": verifyHi,
  "bootable-usb-android": androidHi,
  "windows-usb-linux-mac": windowsHi,
  "multiboot-usb": vaultHi,
};
