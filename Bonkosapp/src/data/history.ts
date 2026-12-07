import type { ReleaseFiles } from "../types/release";
import older from "./history.json";
import { RELEASE } from "./releases";

/** Every published release, the latest first. */
export const HISTORY: readonly ReleaseFiles[] = [RELEASE, ...older];

export const neighbours = (
  releases: readonly ReleaseFiles[],
  version: string,
): { newer?: ReleaseFiles | undefined; older?: ReleaseFiles | undefined } => {
  const index = releases.findIndex((release) => release.version === version);
  return index < 0 ? {} : { newer: releases[index - 1], older: releases[index + 1] };
};
