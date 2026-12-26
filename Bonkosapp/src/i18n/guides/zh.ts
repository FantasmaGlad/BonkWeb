import type { GuidePagesText } from "../../types/guide";
import { androidZh } from "./android/zh";
import { vaultZh } from "./vault/zh";
import { verifyZh } from "./verify/zh";
import { windowsZh } from "./windows/zh";

export const guidePagesZh: GuidePagesText = {
  "verify-iso": verifyZh,
  "bootable-usb-android": androidZh,
  "windows-usb-linux-mac": windowsZh,
  "multiboot-usb": vaultZh,
};
