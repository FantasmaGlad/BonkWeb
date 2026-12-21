import type { Arch, Distro, Os } from "./machine";

type ReleaseAsset = { name: string; size: number; sha256: string };

export type ReleaseFiles = {
  version: string;
  tag: string;
  published: string;
  base: string;
  assets: ReleaseAsset[];
};

export type Release = ReleaseFiles & {
  downloads: number | null;
};

export type BuildArch = Arch | "universal";

type MacHost = "intel" | "appleSilicon";

type BuildTemplate = {
  arch: BuildArch;
  format: string;
  file: string;
  host?: MacHost;
  system?: string;
};

export type PlatformDefinition = {
  id: string;
  os: Os;
  name?: string;
  logos: readonly string[];
  distros?: readonly Distro[];
  from?: string;
  builds: readonly BuildTemplate[];
};

export type Build = {
  arch: BuildArch;
  format: string;
  name: string;
  url: string;
  size: number;
  sha256: string;
  host?: MacHost | undefined;
  system?: string | undefined;
};

export type Platform = Omit<PlatformDefinition, "builds"> & { builds: Build[] };

export type OsGroup = {
  os: Os;
  name: string;
  logo: string;
  archNames?: Partial<Record<BuildArch, string>>;
};

type ChannelBase = {
  id: string;
  anchor: string;
  name: string;
  scope: string;
  os: Os;
  logo: string;
};

export type ComingManager = ChannelBase & { review: string };

export type PackageManager = ChannelBase & {
  distros?: readonly Distro[];
  status?: "shared";
  swaps: boolean;
  install: string;
  script?: string;
  cli: string;
  update: string;
  remove: string;
};

export type Channel = PackageManager | ComingManager;
