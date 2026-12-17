import {
  CATALOG_SITE,
  CATALOG_URL,
  COLLABORATION,
  COMMANDS_PAGE,
  MIRROR,
  OVERLAY,
  PACKAGES,
  RELEASES,
  SECURITY_MAIL,
  SECURITY_POLICY,
  SITE,
  SOURCE,
  TAP,
} from "../data/links";
import { PACKAGE_MANAGERS, REPOSITORIES, SCRIPTS } from "../data/packageManagers";
import { OS_GROUPS, osRange } from "../data/platforms";
import { PROCESSORS } from "../data/processors";
import type { Dictionary } from "../i18n/en";
import { figuresOf, summarize } from "../shared/catalog/summary";
import { processorSystems } from "../shared/machine/processor";
import type { Catalog } from "../types/catalog";
import type { CommandSet } from "../types/command";
import type { Guide, GuideBlock } from "../types/guide";
import type { Release, ReleaseFiles } from "../types/release";
import { PATHS, processorPath, releasePath } from "./routes";

type LlmsSources = {
  text: Dictionary;
  catalog: Catalog | null;
  release: Release;
  history: readonly ReleaseFiles[];
  commands: CommandSet;
  anchors: ReadonlySet<string>;
};

const INTRO_GUIDES = ["start", "safety", "command-line"];
const SCRIPT_NOTE = "command line only, without administrator rights";
const PACKAGE_SECTIONS = [
  ["termux", "Termux", "Android, APT repository added by install.sh, without root"],
  ["scripts", "Install scripts", "install.sh and install.ps1"],
  [
    "keys",
    "Signing keys",
    "OpenPGP key of the repositories with its fingerprint, and the FreeBSD pkg key",
  ],
] as const;

const absolute = (markdown: string): string => markdown.replace(/\]\(\//g, `](${SITE}/`);

const link = (label: string, url: string, note: string): string =>
  `- [${label}](${url}): ${note.replace(/\.$/, "")}`;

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
  const hosts = OS_GROUPS.map(osRange).join(", ");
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

const guide = ({ text }: LlmsSources): string[] => [
  "## Guide",
  "",
  link(text.nav.docs, `${SITE}${PATHS.docs}`, text.descriptions.docs),
  ...text.docs.guides.map((entry) =>
    link(entry.title, `${SITE}${PATHS.docs}#${entry.id}`, entry.summary),
  ),
];

const commands = ({ commands, anchors }: LlmsSources): string[] => [
  "## Commands",
  "",
  link(
    "Command reference",
    `${SITE}${COMMANDS_PAGE}`,
    "Every command, its options and its error codes, as printed by the latest release",
  ),
  ...commands.commands
    .filter((entry) => anchors.has(commandAnchor(entry.command)))
    .map((entry) =>
      link(
        `\`${entry.command}\``,
        `${SITE}${COMMANDS_PAGE}#${commandAnchor(entry.command)}`,
        entry.text.en,
      ),
    ),
];

const scopeOf = (id: string): string =>
  PACKAGE_MANAGERS.find((entry) => entry.id === id)?.scope ?? id;

const packages = (text: Dictionary): string[] =>
  [
    link(
      text.footer.packages,
      PACKAGES,
      "Signed package repositories, Scoop manifests and install scripts, one section per channel",
    ),
    ...REPOSITORIES.map(({ name, anchor, scope }) => link(name, `${PACKAGES}/#${anchor}`, scope)),
    ...PACKAGE_SECTIONS.map(([anchor, name, note]) => link(name, `${PACKAGES}/#${anchor}`, note)),
  ].map((line, index) => (index ? `  ${line}` : line));

const install = ({ text, history }: LlmsSources): string[] => [
  "## Install",
  "",
  link(text.nav.download, `${SITE}${PATHS.download}`, text.descriptions.download),
  ...PROCESSORS.map((processor) =>
    link(
      text.processors.heading(text.processors.names[processor.arch]),
      `${SITE}${processorPath(processor)}`,
      [processorSystems(processor), text.processors.notes[processor.arch]]
        .filter(Boolean)
        .join(". "),
    ),
  ),
  ...packages(text),
  link("Homebrew tap", TAP, scopeOf("brew")),
  link("Gentoo overlay", OVERLAY, scopeOf("portage")),
  link(text.footer.releases, RELEASES, "Every file of the latest release, with SHA256SUMS"),
  link(text.nav.releases, `${SITE}${PATHS.releases}`, text.descriptions.releases),
  ...history.map(
    ({ version, published }) =>
      `  ${link(`Bonk ${version}`, `${SITE}${releasePath(version)}`, `Published on ${published}`)}`,
  ),
  `- ${text.install.unix}, ${SCRIPT_NOTE}: \`${SCRIPTS.unix.install}\``,
  `- ${text.install.windows}, ${SCRIPT_NOTE}: \`${SCRIPTS.windows.install}\``,
  `- ${text.install.termux}: \`${SCRIPTS.termux.install}\``,
  ...REPOSITORIES.filter(({ script }) => script).map(
    ({ scope, script }) => `- ${scope}: \`${script}\``,
  ),
];

const catalog = ({ text, catalog: live }: LlmsSources): string[] => {
  const counts = live ? figuresOf(summarize(live)) : null;
  return [
    "## Catalog",
    "",
    link(
      text.nav.systems,
      `${SITE}${PATHS.marketplace}`,
      counts ? text.descriptions.marketplace(counts.systems, counts.images) : text.home.catalogText,
    ),
    link(
      "Catalog page",
      `${CATALOG_SITE}/`,
      "Signed list of the images Bonk can write, with each publisher's link",
    ),
    link(text.footer.catalog, `${CATALOG_URL}catalog.json`, text.home.catalogText),
    link(
      "Catalog signature",
      `${CATALOG_URL}catalog.json.sig`,
      "Ed25519, over the exact bytes of catalog.json",
    ),
    link(
      "Catalog updates",
      `${CATALOG_URL}updates.json`,
      "Newer releases found at publishers, not yet in the catalog",
    ),
    link(`${text.home.downloads} (JSON)`, `${SITE}/api/downloads.json`, text.home.downloadsTitle),
  ];
};

const documentation = (): string[] => [
  "## Documentation",
  "",
  link(
    "Project documentation",
    `${COLLABORATION}/`,
    "Status, decisions, releases, procedures and technical reference of the project",
  ),
  link(
    "Project documentation index",
    `${COLLABORATION}/llms.txt`,
    "Every page of the project documentation",
  ),
  link(
    "Repositories",
    `${COLLABORATION}/docs/repositories.html`,
    "Every repository of the project and what it holds",
  ),
];

const security = ({ text }: LlmsSources): string[] => [
  "## Security",
  "",
  link(
    text.footer.security,
    SECURITY_POLICY,
    "How to report a vulnerability privately, with the OpenPGP key fingerprint",
  ),
  link("security.txt", `${SITE}/.well-known/security.txt`, "Signed contact file, RFC 9116"),
  link(
    "OpenPGP key",
    `${SITE}/.well-known/security.asc`,
    `For encrypted reports to ${SECURITY_MAIL}`,
  ),
];

const contributing = ({ text }: LlmsSources): string[] => [
  "## Contributing",
  "",
  link(text.footer.source, SOURCE, "Rust, MIT license"),
  link(
    "Contributing guide",
    `${SOURCE}/blob/main/docs/CONTRIBUTING.md`,
    "How to propose a change, in English or French",
  ),
  link("Discussions", `${SOURCE}/discussions`, "Questions, in English or French"),
  link("Issues", `${SOURCE}/issues`, "Bug reports and proposals, in English or French"),
];

const optional = ({ text }: LlmsSources): string[] => [
  "## Optional",
  "",
  link(text.nav.gitlab, MIRROR, "Copy of the source code, its branches and tags"),
  link("French version of the site", `${SITE}/?lang=fr`, "The same pages, in French"),
];

const SECTIONS = [
  guide,
  commands,
  install,
  catalog,
  documentation,
  security,
  contributing,
  optional,
];

export const llmsText = (sources: LlmsSources): string => {
  const { text } = sources;
  const intro = INTRO_GUIDES.flatMap((id) => {
    const entry = text.docs.guides.find((candidate) => candidate.id === id);
    return entry ? [guideBody(entry)] : [];
  });
  return `${[
    "# Bonk",
    `> ${text.descriptions.home}`,
    figures(sources).join(" "),
    ...intro,
    ...SECTIONS.map((section) => section(sources).join("\n")),
  ].join("\n\n")}\n`;
};
