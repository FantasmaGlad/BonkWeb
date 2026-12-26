import type { GuidePagesText } from "../../types/guide";
import { androidFr } from "./android/fr";
import { vaultFr } from "./vault/fr";
import { verifyFr } from "./verify/fr";
import { windowsFr } from "./windows/fr";

export const guidePagesFr: GuidePagesText = {
  "verify-iso": verifyFr,
  "bootable-usb-android": androidFr,
  "windows-usb-linux-mac": windowsFr,
  "multiboot-usb": vaultFr,
};
