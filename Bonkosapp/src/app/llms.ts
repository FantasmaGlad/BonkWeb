import {
  CATALOG_URL,
  COMMANDS_PAGE,
  MIRROR,
  PACKAGES,
  RELEASES,
  SECURITY_POLICY,
  SITE,
  SOURCE,
} from "../data/links";
import { SCRIPTS } from "../data/packageManagers";
import { OS_GROUPS } from "../data/platforms";
import { PROCESSORS } from "../data/processors";
import type { Dictionary } from "../i18n/en";
import { figuresOf, summarize } from "../shared/catalog/summary";
import { processorSummary } from "../shared/machine/processor";
import type { Catalog } from "../types/catalog";
import type { CommandSet } from "../types/command";
import type { Guide, GuideBlock } from "../types/guide";
import type { Release } from "../types/release";
import { PATHS, processorPath } from "./routes";

type LlmsSources = {
  text: Dictionary;
  catalog: Catalog | null;
  release: Release;
  commands: CommandSet;
  /** Section ids of the command page built with this release: a command it lacks gets no link. */
  anchors: ReadonlySet<string>;
};

const INTRO_GUIDES = ["start", "safety", "command-line"];
const SCRIPT_NOTE = "command line only, without administrator rights";

const absolute = (markdown: string): string => markdown.replace(/\]\(\//g, `](${SITE}/`);

const link = (label: string, url: string, note?: string): string =>
  `- [${label}](${url})${note ? `: ${note}` : ""}`;

/** Same rule as the anchors of the command reference page: the words after `bonk`, joined by dashes. */
export const commandAnchor = (command: string): string =>
  command.split(" ").slice(1).join("-") || "bonk";

export const pageAnchors = (page: string): Set<string> =>
  new Set([...page.matchAll(/<section id="([^"]+)">/g)].map((match) => match[1] ?? ""));

const block = (item: GuideBlock): string => {
  switch (item.kind) {
    case "text":
      return absolute(item.text);
    case "steps":
      return item.items.map((step, index) => `${index + 1}. ${absolute(step)}`).join("\n");
    case "command":
      return `\`\`\`sh\n${item.value}\n\`\`\``;
  }
};

const guideBody = (guide: Guide): string =>
  [`${guide.title}:`, ...guide.blocks.map(block)].join("\n\n");

const figures = ({ text, catalog, release }: LlmsSources): string[] => {
  const hosts = OS_GROUPS.map((group) => group.name).join(", ");
  const lines = [`${text.install.intro(release.version, release.published)} Runs on ${hosts}.`];
  if (catalog) {
    const { systems, images } = figuresOf(summarize(catalog));
    lines.push(text.descriptions.marketplace(systems, images));
  }
  if (release.downloads !== null) {
    lines.push(`${text.home.downloadsTitle}: ${release.downloads}.`);
  }
  return lines;
};

const install = ({ text }: LlmsSources): string[] => [
  "## Install",
  "",
  link(text.nav.download, `${SITE}${PATHS.download}`, text.descriptions.download),
  ...PROCESSORS.map((processor) =>
    link(
      text.processors.heading(text.processors.names[processor.arch]),
      `${SITE}${processorPath(processor)}`,
      processorSummary(text, processor),
    ),
  ),
  link(text.nav.releases, `${SITE}${PATHS.releases}`, text.descriptions.releases),
  link(text.footer.packages, PACKAGES, text.install.sectionTexts.terminal),
  link(text.footer.releases, RELEASES),
  `- ${text.install.unix}, ${SCRIPT_NOTE}: \`${SCRIPTS.unix.install}\``,
  `- ${text.install.windows}, ${SCRIPT_NOTE}: \`${SCRIPTS.windows.install}\``,
  `- ${text.install.termux}: \`${SCRIPTS.termux.install}\``,
];

const sections = (sources: LlmsSources): string[] => {
  const { text, commands, anchors } = sources;
  const published = commands.commands.filter((entry) => anchors.has(commandAnchor(entry.command)));
  return [
    "## Guide",
    "",
    ...text.docs.guides.map((guide) =>
      link(guide.title, `${SITE}${PATHS.docs}#${guide.id}`, guide.summary),
    ),
    "",
    "## Commands",
    "",
    ...published.map((entry) =>
      link(
        `\`${entry.command}\``,
        `${SITE}${COMMANDS_PAGE}#${commandAnchor(entry.command)}`,
        entry.text.en,
      ),
    ),
    "",
    ...install(sources),
    "",
    "## Data",
    "",
    link(text.footer.catalog, `${CATALOG_URL}catalog.json`, text.home.catalogText),
    link(`${text.home.downloads} (JSON)`, `${SITE}/api/downloads.json`, text.home.downloadsTitle),
    "",
    "## Contributing",
    "",
    link(text.footer.source, SOURCE, "Rust, MIT license"),
    link("Contributing guide", `${SOURCE}/blob/main/docs/CONTRIBUTING.md`),
    link("Discussions", `${SOURCE}/discussions`, "questions, in English or French"),
    link("Issues", `${SOURCE}/issues`, "bug reports and proposals, in English or French"),
    link(text.footer.security, SECURITY_POLICY, text.footer.policy),
    "",
    "## Optional",
    "",
    link(text.nav.gitlab, MIRROR),
    link("French version of the site", `${SITE}/?lang=fr`),
  ];
};

/** The llms.txt of the site (llmstxt.org): written at build time from the same data as its pages. */
export const llmsText = (sources: LlmsSources): string => {
  const { text } = sources;
  const intro = INTRO_GUIDES.flatMap((id) => {
    const guide = text.docs.guides.find((candidate) => candidate.id === id);
    return guide ? [guideBody(guide)] : [];
  });
  return `${[
    "# Bonk",
    `> ${text.descriptions.home}`,
    figures(sources).join(" "),
    ...intro,
    sections(sources).join("\n"),
  ].join("\n\n")}\n`;
};
