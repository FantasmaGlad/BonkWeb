import type { GuidePagesText } from "../../types/guide";
import { androidFr } from "./android/fr";
import { automateFr } from "./automate/fr";
import { reuseFr } from "./reuse/fr";
import { vaultFr } from "./vault/fr";
import { verifyFr } from "./verify/fr";
import { windowsFr } from "./windows/fr";
import { writeFr } from "./write/fr";

export const guidePagesFr: GuidePagesText = {
  "write-usb": writeFr,
  "reuse-usb": reuseFr,
  "windows-usb-linux-mac": windowsFr,
  "bootable-usb-android": androidFr,
  "multiboot-usb": vaultFr,
  "verify-iso": verifyFr,
  automate: automateFr,
};
