export const SYSTEM_PAGES = [
  { id: "ubuntu", name: "Ubuntu" },
  { id: "debian", name: "Debian" },
  { id: "arch", name: "Arch Linux" },
  { id: "fedora", name: "Fedora" },
  { id: "linuxmint", name: "Linux Mint" },
  { id: "kali", name: "Kali Linux" },
  { id: "opensuse", name: "openSUSE" },
  { id: "raspios", name: "Raspberry Pi OS" },
  { id: "freebsd", name: "FreeBSD" },
  { id: "windows", name: "Windows" },
  { id: "zorin", name: "Zorin OS" },
  { id: "manjaro", name: "Manjaro" },
  { id: "rockylinux", name: "Rocky Linux" },
  { id: "almalinux", name: "AlmaLinux" },
  { id: "alpine", name: "Alpine Linux" },
  { id: "nixos", name: "NixOS" },
  { id: "tails", name: "Tails" },
  { id: "bazzite", name: "Bazzite" },
  { id: "mxlinux", name: "MX Linux" },
  { id: "centos", name: "CentOS Stream" },
] as const;

export type SystemPageId = (typeof SYSTEM_PAGES)[number]["id"];

const NAMES: ReadonlyMap<string, string> = new Map(SYSTEM_PAGES.map(({ id, name }) => [id, name]));

export const hasPage = (id: string): id is SystemPageId => NAMES.has(id);

export const nameOf = (id: SystemPageId): string => NAMES.get(id) ?? id;
