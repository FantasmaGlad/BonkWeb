import type { Arch } from "../types/machine";
import type { Platform, PlatformDefinition, Release, ReleaseFiles } from "../types/release";
import { APP_PLATFORMS, CLI_PLATFORMS, UNIVERSAL } from "./platforms";
import snapshot from "./releases.json";

export const RELEASE: Release = snapshot;

export const resolvePlatforms = (
  definitions: readonly PlatformDefinition[],
  release: ReleaseFiles,
): Platform[] =>
  definitions
    .map((definition) => ({
      ...definition,
      builds: definition.builds.flatMap(({ arch, format, file, host, system }) => {
        const name = file.replaceAll("{version}", release.version);
        const asset = release.assets.find((candidate) => candidate.name === name);
        return asset
          ? [
              {
                arch,
                format,
                name,
                url: `${release.base}/${name}`,
                size: asset.size,
                sha256: asset.sha256,
                host,
                system,
              },
            ]
          : [];
      }),
    }))
    .filter((platform) => platform.builds.length > 0);

export const releasePlatforms = (
  release: ReleaseFiles,
): { apps: Platform[]; clis: Platform[] } => ({
  apps: resolvePlatforms(APP_PLATFORMS, release),
  clis: resolvePlatforms(CLI_PLATFORMS, release),
});

export const offeredFiles = (release: ReleaseFiles): number =>
  Object.values(releasePlatforms(release))
    .flat()
    .reduce((count, { builds }) => count + builds.length, 0);

export const { apps: APPS, clis: CLIS } = releasePlatforms(RELEASE);

export const forProcessor = (platforms: readonly Platform[], arch: Arch): Platform[] =>
  platforms
    .map((platform) => ({
      ...platform,
      builds: platform.builds.filter(
        (build) => build.arch === arch || (build.arch === "universal" && UNIVERSAL.includes(arch)),
      ),
    }))
    .filter((platform) => platform.builds.length > 0);
