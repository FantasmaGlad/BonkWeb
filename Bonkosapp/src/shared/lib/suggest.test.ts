import { expect, it } from "vitest";
import { PACKAGE_MANAGERS } from "../../data/packageManagers";
import { APP_PLATFORMS } from "../../data/platforms";
import { resolvePlatforms } from "../../data/releases";
import type { Release } from "../../types/release";
import { suggestBuild, suggestManager } from "./suggest";

const release = (version: string, without: string[] = []): Release => ({
  version,
  tag: `v${version}`,
  published: "2026-01-01",
  base: `https://example.test/v${version}`,
  assets: APP_PLATFORMS.flatMap((platform) => platform.builds)
    .map((build) => build.file.replaceAll("{version}", version))
    .filter((name) => !without.some((part) => name.includes(part)))
    .map((name) => ({ name, size: 1, sha256: "a".repeat(64) })),
  downloads: 0,
});

const ALL = resolvePlatforms(APP_PLATFORMS, release("9.9.9"));
const NO_RISCV = resolvePlatforms(APP_PLATFORMS, release("9.9.9", ["riscv64"]));
const ARM_ONLY_APK = resolvePlatforms(APP_PLATFORMS, release("9.9.9", ["android-x86_64"]));

it("picks the distribution's package and refuses to guess the processor", () => {
  const format = (machine: Parameters<typeof suggestBuild>[1]) =>
    suggestBuild(ALL, machine)?.build.format;
  expect(format({ os: "linux", arch: "x86_64", distro: "debian" })).toBe(".deb");
  expect(format({ os: "linux", arch: "x86_64" })).toBe(".deb");
  expect(format({ os: "linux", arch: "x86_64", distro: "manjaro" })).toBe(".pkg.tar.zst");
  expect(format({ os: "linux", arch: "i686", distro: "other" })).toBe(".tar.gz");
  expect(format({ os: "linux", arch: "x86_64", distro: "gentoo" })).toBeUndefined();
  expect(format({ os: "macos" })).toBe(".dmg");
  expect(format({ os: "windows" })).toBeUndefined();
  expect(format({ os: "other" })).toBeUndefined();
});

it("offers RISC-V once the release carries its files", () => {
  const name = (platforms: typeof ALL, distro?: "debian" | "fedora" | "arch" | "other") =>
    suggestBuild(platforms, { os: "linux", arch: "riscv64", distro })?.build.name;
  expect(name(ALL, "debian")).toBe("bonk_9.9.9-1_riscv64.deb");
  expect(name(ALL, "fedora")).toBe("bonk-9.9.9-1.riscv64.rpm");
  expect(name(ALL, "arch")).toBe("bonk-9.9.9-1-riscv64.pkg.tar.zst");
  expect(name(ALL, "other")).toBe("bonk-9.9.9-linux-riscv64.tar.gz");
  expect(name(NO_RISCV, "debian")).toBeUndefined();
  expect(name(NO_RISCV, "other")).toBeUndefined();
});

it("offers macOS an image per processor and suggests the universal one", () => {
  const macos = ALL.find((platform) => platform.id === "macos");
  expect(macos?.builds.map((build) => build.arch)).toEqual(["universal", "aarch64", "x86_64"]);
  expect(suggestBuild(ALL, { os: "macos", arch: "x86_64" })?.build.name).toBe(
    "bonk-9.9.9-macos-universal.dmg",
  );
});

it("offers 32-bit x86 its distribution's package", () => {
  const name = (distro: "debian" | "fedora" | "arch" | "other") =>
    suggestBuild(ALL, { os: "linux", arch: "i686", distro })?.build.name;
  expect(name("debian")).toBe("bonk_9.9.9-1_i386.deb");
  expect(name("fedora")).toBe("bonk-9.9.9-1.i686.rpm");
  expect(name("arch")).toBe("bonk-9.9.9-1-pentium4.pkg.tar.zst");
  expect(name("other")).toBe("bonk-9.9.9-linux-i686.tar.gz");
});

it("offers the Android app only to processors the release covers", () => {
  const apk = (platforms: typeof ALL, arch?: "x86_64" | "aarch64" | "i686") =>
    suggestBuild(platforms, { os: "android", arch })?.build.name;
  expect(apk(ARM_ONLY_APK, "aarch64")).toContain("android-arm64.apk");
  expect(apk(ARM_ONLY_APK, undefined)).toContain("android-arm64.apk");
  expect(apk(ARM_ONLY_APK, "x86_64")).toBeUndefined();
  expect(apk(ALL, "x86_64")).toContain("android-x86_64.apk");
  expect(apk(ALL, "i686")).toBeUndefined();
});

it("opens on the machine's package manager", () => {
  const manager = (machine: Parameters<typeof suggestManager>[1]) =>
    suggestManager(PACKAGE_MANAGERS, machine)?.id;
  expect(manager({ os: "linux", distro: "suse" })).toBe("zypper");
  expect(manager({ os: "linux", distro: "gentoo" })).toBe("portage");
  expect(manager({ os: "linux" })).toBe("apt");
  expect(manager({ os: "macos" })).toBe("brew");
  expect(manager({ os: "windows" })).toBe("scoop");
  expect(manager({ os: "android" })).toBeUndefined();
});
