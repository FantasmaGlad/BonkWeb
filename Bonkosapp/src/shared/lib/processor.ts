import { OS_GROUPS } from "../../data/platforms";
import type { Processor } from "../../data/processors";
import { APPS, forProcessor } from "../../data/releases";
import type { Dictionary } from "../../i18n/en";

/** One sentence on what a processor gets, from the builds of the latest release. */
export const processorSummary = (text: Dictionary, { arch }: Processor): string => {
  const platforms = forProcessor(APPS, arch);
  const systems = OS_GROUPS.filter((group) => platforms.some((item) => item.os === group.os));
  const builds = platforms.flatMap((platform) => platform.builds);
  const emulated = builds.length > 0 && builds.every((build) => build.status === "emulated");
  return [
    text.descriptions.processor(
      text.processors.names[arch],
      systems.map((group) => group.name).join(", "),
    ),
    text.processors.notes[arch],
    emulated ? text.common.status.emulated : "",
  ]
    .filter(Boolean)
    .join(" ");
};
