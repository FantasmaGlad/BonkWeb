import type { GuidePagesText } from "../../types/guide";
import { androidEs } from "./android/es";
import { automateEs } from "./automate/es";
import { reuseEs } from "./reuse/es";
import { vaultEs } from "./vault/es";
import { verifyEs } from "./verify/es";
import { windowsEs } from "./windows/es";
import { writeEs } from "./write/es";

export const guidePagesEs: GuidePagesText = {
  "write-usb": writeEs,
  "reuse-usb": reuseEs,
  "windows-usb-linux-mac": windowsEs,
  "bootable-usb-android": androidEs,
  "multiboot-usb": vaultEs,
  "verify-iso": verifyEs,
  automate: automateEs,
};
