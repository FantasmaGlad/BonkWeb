import { ARCH_LABELS, OS_GROUPS, osName } from "../../data/platforms";
import type { Processor } from "../../data/processors";
import { APPS, forProcessor } from "../../data/releases";
import type { Dictionary } from "../../i18n/en";
import type { BuildArch } from "../../types/release";

export const archLabel = (text: Dictionary["install"], arch: BuildArch): string =>
  arch === "universal" ? text.universal : ARCH_LABELS[arch];

export const processorSystems = ({ arch }: Processor): string => {
  const platforms = forProcessor(APPS, arch);
  return OS_GROUPS.filter((group) => platforms.some((item) => item.os === group.os))
    .map((group) => osName(group, arch))
    .join(", ");
};

export const processorSummary = (text: Dictionary, processor: Processor): string =>
  [
    text.descriptions.processor(text.processors.names[processor.arch], processorSystems(processor)),
    text.processors.notes[processor.arch],
  ]
    .filter(Boolean)
    .join(" ");
