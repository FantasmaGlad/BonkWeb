import { OS_GROUPS } from "../../../data/platforms";
import type { Arch } from "../../../types/machine";
import type { Platform } from "../../../types/release";
import { BuildLinks, BuildList } from "./BuildLinks";

export function CliArchives({
  platforms,
  arch,
}: {
  platforms: readonly Platform[];
  arch: Arch | undefined;
}) {
  return (
    <BuildList>
      {platforms.map((platform) => (
        <BuildLinks
          key={platform.id}
          platform={platform}
          name={
            platform.name ??
            OS_GROUPS.find((group) => group.os === platform.os)?.name ??
            platform.id
          }
          arch={arch}
        />
      ))}
    </BuildList>
  );
}
