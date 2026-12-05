import { CATALOG_URL } from "./links";

/** Logos shipped with the site in higher resolution; the other systems keep the catalog's icon. */
export const LOCAL_LOGOS: ReadonlySet<string> = new Set([
  "almalinux",
  "arch",
  "debian",
  "fedora",
  "gentoo",
  "kali",
  "linuxmint",
  "manjaro",
  "nixos",
  "opensuse",
  "rockylinux",
  "ubuntu",
  "windows",
  "zorin",
]);

export const localLogo = (name: string): string => `/logos/${name}.png`;

export const logoOf = (family: { id: string; icon: string }): string =>
  LOCAL_LOGOS.has(family.id) ? localLogo(family.id) : `${CATALOG_URL}${family.icon}`;
