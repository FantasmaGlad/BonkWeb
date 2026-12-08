import { OS_GROUPS } from "../../data/platforms";
import type { Processor } from "../../data/processors";
import { APPS, forProcessor } from "../../data/releases";
import type { Dictionary } from "../../i18n/en";

export const processorSystems = ({ arch }: Processor): string => {
  const platforms = forProcessor(APPS, arch);
  return OS_GROUPS.filter((group) => platforms.some((item) => item.os === group.os))
    .map((group) => group.name)
    .join(", ");
};

export const processorNotes = (text: Dictionary, { arch }: Processor): string => {
  const builds = forProcessor(APPS, arch).flatMap((platform) => platform.builds);
  const emulated = builds.length > 0 && builds.every((build) => build.status === "emulated");
  return [text.processors.notes[arch], emulated ? text.common.status.emulated : ""]
    .filter(Boolean)
    .join(" ");
};

export const processorSummary = (text: Dictionary, processor: Processor): string =>
  [
    text.descriptions.processor(text.processors.names[processor.arch], processorSystems(processor)),
    processorNotes(text, processor),
  ]
    .filter(Boolean)
    .join(" ");
