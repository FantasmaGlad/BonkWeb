import type { Arch, Distro, Machine } from "../../types/machine";

type Hints = { architecture?: string; bitness?: string };

const archOf = (agent: string, platform: string, hints: Hints): Arch | undefined => {
  if (hints.architecture === "arm") {
    return hints.bitness === "32" ? undefined : "aarch64";
  }
  if (hints.architecture === "x86") {
    return hints.bitness === "32" ? "i686" : "x86_64";
  }
  const text = `${agent} ${platform}`;
  if (/aarch64|arm64|armv8/i.test(text)) {
    return "aarch64";
  }
  if (/x86_64|x86-64|x64|amd64|wow64/i.test(text)) {
    return "x86_64";
  }
  if (/riscv64/i.test(text)) {
    return "riscv64";
  }
  return /i[3-6]86/i.test(text) ? "i686" : undefined;
};

const distroOf = (agent: string): Distro | undefined => {
  const names: [RegExp, Distro][] = [
    [/manjaro/i, "manjaro"],
    [/\barch\b/i, "arch"],
    [/ubuntu|debian|mint/i, "debian"],
    [/fedora|red hat|rocky|alma/i, "fedora"],
    [/suse/i, "suse"],
    [/gentoo/i, "gentoo"],
  ];
  return names.find(([name]) => name.test(agent))?.[1];
};

export const isOtherDevice = (agent: string): boolean => /iphone|ipad|cros/i.test(agent);

const osOf = (agent: string): Machine["os"] =>
  /android/i.test(agent)
    ? "android"
    : isOtherDevice(agent)
      ? "other"
      : /windows/i.test(agent)
        ? "windows"
        : /mac os x|macintosh/i.test(agent)
          ? "macos"
          : /freebsd/i.test(agent)
            ? "freebsd"
            : /linux|x11/i.test(agent)
              ? "linux"
              : "other";

const desktopSiteOs = (os: Machine["os"]): Machine["os"] | undefined =>
  os === "linux" ? "android" : os === "macos" ? "other" : undefined;

export const detect = (
  agent: string,
  platform: string,
  hints: Hints = {},
  touchOnly = false,
): Machine => {
  const named = osOf(agent);
  const tablet = touchOnly ? desktopSiteOs(named) : undefined;
  const os = tablet ?? named;
  return {
    os,
    arch: os === "macos" || tablet ? undefined : archOf(agent, platform, hints),
    distro: os === "linux" ? distroOf(agent) : undefined,
  };
};

type AgentData = { getHighEntropyValues?: (keys: string[]) => Promise<Hints> };

export const isTouchOnly = (): boolean =>
  typeof matchMedia === "function" &&
  matchMedia("(any-hover: none) and (any-pointer: coarse)").matches;

export const readHints = async (): Promise<Hints> => {
  const data = (navigator as Navigator & { userAgentData?: AgentData }).userAgentData;
  try {
    return (await data?.getHighEntropyValues?.(["architecture", "bitness"])) ?? {};
  } catch {
    return {};
  }
};
