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
  /** Downloads of every release file, deleted releases included, from the daily ledger; null when unread. */
  downloads: number | null;
};

export type BuildArch = Arch | "universal";

/** real: tested on physical hardware; shared: sees a drive once it is shared with the environment in the system settings; emulated: run under emulation only. */
type Status = "real" | "shared" | "emulated";

/** The Macs a build is for, when one system holds several. */
export type MacHost = "intel" | "appleSilicon";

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
  /** First release that carries it: absent from older ones without being an error. */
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
