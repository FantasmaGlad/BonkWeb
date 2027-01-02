import { type ReactNode, useState } from "react";
import { COMMANDS_ANCHOR, PATHS } from "../../app/routes";
import { MIRROR_RELEASES, RELEASES } from "../../data/links";
import { REPOSITORIES } from "../../data/packageManagers";
import { APPS, RELEASE } from "../../data/releases";
import { loadCommandTexts } from "../../i18n/commandTexts";
import { useLanguage, useText } from "../../i18n/I18nProvider";
import { Link } from "../../router/Link";
import { dateLabel, listLabel } from "../../shared/catalog/format";
import { Breadcrumb } from "../../shared/components/Breadcrumb";
import { FirstScreen } from "../../shared/components/FirstScreen";
import { InlineText } from "../../shared/components/InlineText";
import { LoadBoundary } from "../../shared/components/LoadBoundary";
import { useOsDetection } from "../../shared/hooks/useOsDetection";
import { AppDownloads } from "./components/AppDownloads";
import { CliOnly } from "./components/CliOnly";
import { CommandReference } from "./components/CommandReference";
import { ProcessorNav } from "./components/ProcessorNav";
import { TerminalInstall } from "./components/TerminalInstall";
import styles from "./Download.module.css";

const ANCHORS = {
  apps: "apps",
  terminal: "terminal",
  cli: "cli",
  commands: COMMANDS_ANCHOR,
} as const;
const ORDER = ["apps", "terminal", "cli", "commands"] as const;

export function Download() {
  const all = useText();
  const text = all.install;
  const language = useLanguage();
  const machine = useOsDetection();
  const [commandTexts] = useState(() => loadCommandTexts(language));
  return (
    <>
      <FirstScreen labelledBy="download-title" next={ANCHORS.apps} nextLabel={text.sections.apps}>
        <Breadcrumb
          trail={[
            { label: "Bonk", to: PATHS.home },
            { label: `${all.nav.download}${all.nav.downloadMore}` },
          ]}
        />
        <h1 id="download-title">{text.title}</h1>
        <p className="lead">
          {text.intro(RELEASE.version, dateLabel(RELEASE.published, language))}{" "}
          <a href={RELEASES}>{all.footer.releases}</a>,{" "}
          <a href={MIRROR_RELEASES}>{all.footer.mirrorReleases}</a>,{" "}
          <Link to={PATHS.releases}>{all.releases.all}</Link>
        </p>
        <Contents />
      </FirstScreen>
      <Section section="apps" description={text.appsText}>
        <p>
          <InlineText text={all.common.firstDrive} />
        </p>
        <ProcessorNav detected={machine.arch} />
        <AppDownloads platforms={APPS} arch={machine.arch} />
      </Section>
      <Section section="terminal" description={text.terminalText}>
        <TerminalInstall machine={machine} />
      </Section>
      <Section section="cli" description={text.cliText}>
        <CliOnly arch={machine.arch} />
      </Section>
      <Section section="commands" description={text.commandsText}>
        <LoadBoundary title={all.titles.download}>
          <CommandReference texts={commandTexts} />
        </LoadBoundary>
      </Section>
    </>
  );
}

function Contents() {
  const text = useText().install;
  const language = useLanguage();
  const summaries = {
    ...text.sectionTexts,
    terminal: text.sectionTexts.terminal(
      listLabel(
        REPOSITORIES.map(({ name }) => name),
        language,
      ),
    ),
  };
  return (
    <nav aria-label={text.title}>
      <ul className={styles.contents}>
        {ORDER.map((section) => (
          <li key={section}>
            <a href={`#${ANCHORS[section]}`}>
              <strong>{text.sections[section]}</strong>
              <span>{summaries[section]}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Section({
  section,
  description,
  children,
}: {
  section: (typeof ORDER)[number];
  description: string;
  children: ReactNode;
}) {
  const text = useText().install;
  const title = `${ANCHORS[section]}-title`;
  return (
    <section id={ANCHORS[section]} className={styles.section} aria-labelledby={title}>
      <h2 id={title}>{text.sections[section]}</h2>
      <p className="muted">
        <InlineText text={description} />
      </p>
      {children}
    </section>
  );
}
