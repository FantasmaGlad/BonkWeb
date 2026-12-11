import type { Arch } from "../types/machine";
import type { BuildArch, OsGroup, PlatformDefinition } from "../types/release";

export const OS_GROUPS: readonly OsGroup[] = [
  { os: "linux", name: "Linux", logo: "linux", status: "real" },
  { os: "freebsd", name: "FreeBSD 14+", logo: "freebsd", status: "virtual" },
  { os: "windows", name: "Windows 10+", logo: "windows", status: "real" },
  { os: "macos", name: "macOS 12+", logo: "apple", status: "real" },
  { os: "android", name: "Android 8+", logo: "android", status: "real" },
];

export const ARCH_LABELS: Record<BuildArch, string> = {
  x86_64: "x86_64",
  aarch64: "ARM64",
  i686: "x86",
  riscv64: "RISC-V",
  universal: "Universal",
};

/** The processors a macOS universal binary holds. */
export const UNIVERSAL: readonly Arch[] = ["x86_64", "aarch64"];

/** `{version}` is replaced by the version of the release; a file the release lacks is not offered. */
export const APP_PLATFORMS: readonly PlatformDefinition[] = [
  {
    id: "linux-deb",
    os: "linux",
    name: "Debian, Ubuntu, Mint",
    logos: ["debian", "ubuntu", "linuxmint"],
    distros: ["debian"],
    builds: [
      { arch: "x86_64", format: ".deb", file: "bonk_{version}-1_amd64.deb" },
      { arch: "aarch64", format: ".deb", file: "bonk_{version}-1_arm64.deb" },
      { arch: "i686", format: ".deb", file: "bonk_{version}-1_i386.deb" },
      {
        arch: "riscv64",
        format: ".deb",
        file: "bonk_{version}-1_riscv64.deb",
        status: "emulated",
      },
    ],
  },
  {
    id: "linux-rpm",
    os: "linux",
    name: "Fedora, RHEL, openSUSE",
    logos: ["fedora", "rhel", "opensuse"],
    distros: ["fedora", "suse"],
    builds: [
      { arch: "x86_64", format: ".rpm", file: "bonk-{version}-1.x86_64.rpm" },
      { arch: "aarch64", format: ".rpm", file: "bonk-{version}-1.aarch64.rpm" },
      { arch: "i686", format: ".rpm", file: "bonk-{version}-1.i686.rpm" },
      {
        arch: "riscv64",
        format: ".rpm",
        file: "bonk-{version}-1.riscv64.rpm",
        status: "emulated",
      },
    ],
  },
  {
    id: "linux-pacman",
    os: "linux",
    name: "Arch, Manjaro",
    logos: ["arch", "manjaro"],
    distros: ["arch", "manjaro"],
    builds: [
      { arch: "x86_64", format: ".pkg.tar.zst", file: "bonk-{version}-1-x86_64.pkg.tar.zst" },
      { arch: "aarch64", format: ".pkg.tar.zst", file: "bonk-{version}-1-aarch64.pkg.tar.zst" },
      { arch: "i686", format: ".pkg.tar.zst", file: "bonk-{version}-1-pentium4.pkg.tar.zst" },
      {
        arch: "riscv64",
        format: ".pkg.tar.zst",
        file: "bonk-{version}-1-riscv64.pkg.tar.zst",
        status: "emulated",
      },
    ],
  },
  {
    id: "linux-tar",
    os: "linux",
    logos: ["linux"],
    distros: ["other"],
    builds: [
      { arch: "x86_64", format: ".tar.gz", file: "bonk-{version}-linux-x86_64.tar.gz" },
      { arch: "aarch64", format: ".tar.gz", file: "bonk-{version}-linux-aarch64.tar.gz" },
      { arch: "i686", format: ".tar.gz", file: "bonk-{version}-linux-i686.tar.gz" },
      {
        arch: "riscv64",
        format: ".tar.gz",
        file: "bonk-{version}-linux-riscv64.tar.gz",
        status: "emulated",
      },
    ],
  },
  {
    id: "freebsd",
    os: "freebsd",
    from: "0.1.14",
    logos: ["freebsd"],
    builds: [
      { arch: "x86_64", format: ".pkg", file: "bonk-{version}-freebsd-x86_64.pkg" },
      {
        arch: "aarch64",
        format: ".pkg",
        file: "bonk-{version}-freebsd-aarch64.pkg",
        status: "emulated",
      },
      { arch: "i686", format: ".pkg", file: "bonk-{version}-freebsd-i686.pkg" },
      {
        arch: "riscv64",
        format: ".pkg",
        file: "bonk-{version}-freebsd-riscv64.pkg",
        status: "emulated",
      },
    ],
  },
  {
    id: "windows",
    os: "windows",
    logos: ["windows"],
    builds: [
      { arch: "x86_64", format: ".exe", file: "bonk-{version}-windows-x86_64-setup.exe" },
      { arch: "aarch64", format: ".exe", file: "bonk-{version}-windows-aarch64-setup.exe" },
      { arch: "i686", format: ".exe", file: "bonk-{version}-windows-i686-setup.exe" },
    ],
  },
  {
    id: "macos",
    os: "macos",
    logos: ["apple"],
    builds: [
      { arch: "universal", format: ".dmg", file: "bonk-{version}-macos-universal.dmg" },
      {
        arch: "aarch64",
        format: ".dmg",
        file: "bonk-{version}-macos-aarch64.dmg",
        host: "appleSilicon",
      },
      {
        arch: "x86_64",
        format: ".dmg",
        file: "bonk-{version}-macos-x86_64.dmg",
        host: "intel",
      },
    ],
  },
  {
    id: "android",
    os: "android",
    logos: ["android"],
    builds: [
      { arch: "aarch64", format: ".apk", file: "bonk-{version}-android-arm64.apk" },
      { arch: "x86_64", format: ".apk", file: "bonk-{version}-android-x86_64.apk" },
    ],
  },
];

export const CLI_PLATFORMS: readonly PlatformDefinition[] = [
  {
    id: "cli-linux",
    os: "linux",
    logos: ["linux"],
    builds: [
      { arch: "x86_64", format: ".tar.gz", file: "bonk-cli-{version}-linux-x86_64.tar.gz" },
      { arch: "aarch64", format: ".tar.gz", file: "bonk-cli-{version}-linux-aarch64.tar.gz" },
      { arch: "i686", format: ".tar.gz", file: "bonk-cli-{version}-linux-i686.tar.gz" },
      {
        arch: "riscv64",
        format: ".tar.gz",
        file: "bonk-cli-{version}-linux-riscv64.tar.gz",
        status: "emulated",
      },
    ],
  },
  {
    id: "cli-freebsd",
    os: "freebsd",
    from: "0.1.14",
    logos: ["freebsd"],
    builds: [
      { arch: "x86_64", format: ".tar.gz", file: "bonk-cli-{version}-freebsd-x86_64.tar.gz" },
      {
        arch: "aarch64",
        format: ".tar.gz",
        file: "bonk-cli-{version}-freebsd-aarch64.tar.gz",
        status: "emulated",
      },
      { arch: "i686", format: ".tar.gz", file: "bonk-cli-{version}-freebsd-i686.tar.gz" },
      {
        arch: "riscv64",
        format: ".tar.gz",
        file: "bonk-cli-{version}-freebsd-riscv64.tar.gz",
        status: "emulated",
      },
    ],
  },
  {
    id: "cli-windows",
    os: "windows",
    logos: ["windows"],
    builds: [
      { arch: "x86_64", format: ".zip", file: "bonk-cli-{version}-windows-x86_64.zip" },
      { arch: "aarch64", format: ".zip", file: "bonk-cli-{version}-windows-aarch64.zip" },
      { arch: "i686", format: ".zip", file: "bonk-cli-{version}-windows-i686.zip" },
    ],
  },
  {
    id: "cli-macos",
    os: "macos",
    logos: ["apple"],
    builds: [
      { arch: "universal", format: ".tar.gz", file: "bonk-cli-{version}-macos-universal.tar.gz" },
      {
        arch: "x86_64",
        format: ".tar.gz",
        file: "bonk-cli-{version}-macos-x86_64.tar.gz",
        host: "intel",
      },
      {
        arch: "aarch64",
        format: ".tar.gz",
        file: "bonk-cli-{version}-macos-aarch64.tar.gz",
        host: "appleSilicon",
      },
    ],
  },
  {
    id: "cli-termux",
    os: "android",
    name: "Termux",
    from: "0.0.6",
    logos: ["android"],
    builds: [
      { arch: "aarch64", format: ".tar.gz", file: "bonk-cli-{version}-android-aarch64.tar.gz" },
      { arch: "x86_64", format: ".tar.gz", file: "bonk-cli-{version}-android-x86_64.tar.gz" },
    ],
  },
];

/** First Bonk version that registers the bonk:// scheme; null while no release does. */
export const DEEP_LINK: { since: string | null; template: string } = {
  since: "0.0.6",
  template: "bonk://install/{image}",
};
