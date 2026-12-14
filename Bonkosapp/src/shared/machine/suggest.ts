import type { Distro, Machine } from "../../types/machine";
import type { Build, PackageManager, Platform } from "../../types/release";

const DEFAULT_DISTRO: Distro = "debian";

export type Suggestion = { platform: Platform; build: Build };

export const suggestBuild = (
  platforms: readonly Platform[],
  machine: Machine,
): Suggestion | undefined => {
  const { os, arch } = machine;
  const distro = machine.distro ?? DEFAULT_DISTRO;
  const platform = platforms.find(
    (candidate) => candidate.os === os && (os !== "linux" || candidate.distros?.includes(distro)),
  );
  const wanted = arch ?? (os === "android" ? "aarch64" : undefined);
  const build = platform?.builds.find(
    (candidate) => candidate.arch === "universal" || candidate.arch === wanted,
  );
  return platform && build ? { platform, build } : undefined;
};

export const nativeManagers = (
  managers: readonly PackageManager[],
  platforms: readonly Platform[],
): PackageManager[] =>
  managers.filter(
    (manager) =>
      manager.distros?.length &&
      !manager.distros.some((distro) =>
        platforms.some((platform) => platform.distros?.includes(distro)),
      ),
  );

export const suggestManager = (
  managers: readonly PackageManager[],
  machine: Machine,
): PackageManager | undefined =>
  managers.find(
    (manager) =>
      manager.os === machine.os &&
      (machine.os !== "linux" || manager.distros?.includes(machine.distro ?? DEFAULT_DISTRO)),
  );
