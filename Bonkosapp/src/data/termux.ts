const BURNER = "/dev/bus/usb/001/002";

const through = (command: string): string => `termux-usb -r -E -e '${command}' ${BURNER}`;

export const TERMUX_DEVICES = "termux-usb -l";

export const TERMUX_BURN = ["bonk list", "bonk burn <DRIVE> debian.iso --sha256 <HEX> --yes"]
  .map(through)
  .join("\n");
