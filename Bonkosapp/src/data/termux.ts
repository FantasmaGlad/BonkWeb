const DEVICE = "/dev/bus/usb/001/002";

export const throughTermux = (command: string): string =>
  `termux-usb -r -E -e '${command}' ${DEVICE}`;

export const TERMUX_DEVICES = "termux-usb -l";

export const TERMUX_BURN = ["bonk list", "bonk burn <DRIVE> debian.iso --sha256 <HEX> --yes"]
  .map(throughTermux)
  .join("\n");
