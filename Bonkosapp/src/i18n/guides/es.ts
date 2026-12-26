import type { GuidePagesText } from "../../types/guide";
import { androidEs } from "./android/es";
import { vaultEs } from "./vault/es";
import { verifyEs } from "./verify/es";
import { windowsEs } from "./windows/es";

export const guidePagesEs: GuidePagesText = {
  "verify-iso": verifyEs,
  "bootable-usb-android": androidEs,
  "windows-usb-linux-mac": windowsEs,
  "multiboot-usb": vaultEs,
};
