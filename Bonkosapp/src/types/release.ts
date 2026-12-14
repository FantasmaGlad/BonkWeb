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

type Status = "real" | "shared" | "virtual" | "emulated";

type MacHost = "intel" | "appleSilicon";

type BuildTemplate = {
  arch: BuildArch;
  format: string;
  file: string;
  status?: Status;
  host?: MacHost;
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
  status?: Status | undefined;
  host?: MacHost | undefined;
};

export type Platform = Omit<PlatformDefinition, "builds"> & { builds: Build[] };

export type OsGroup = { os: Os; name: string; logo: string; status: Status };

export type PackageManager = {
  id: string;
  name: string;
  scope: string;
  os: Os;
  distros?: readonly Distro[];
  status: Status;
  install: string;
  cli: string;
  update: string;
  remove: string;
};
