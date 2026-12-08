import { PATHS } from "../../app/routes";
import { ARCH_LABELS } from "../../data/platforms";
import type { Processor } from "../../data/processors";
import { APPS, CLIS, forProcessor, RELEASE } from "../../data/releases";
import { useLanguage, useText } from "../../i18n/I18nProvider";
import { Link } from "../../router/Link";
import { dateLabel } from "../../shared/catalog/format";
import { Breadcrumb } from "../../shared/components/Breadcrumb";
import { useOsDetection } from "../../shared/hooks/useOsDetection";
import { processorSummary } from "../../shared/machine/processor";
import { AppDownloads } from "./components/AppDownloads";
import { CliArchives } from "./components/CliArchives";
import { ProcessorNav } from "./components/ProcessorNav";
import styles from "./ProcessorPage.module.css";

export function ProcessorPage({ processor }: { processor: Processor }) {
  const all = useText();
  const text = all.install;
  const language = useLanguage();
  const machine = useOsDetection();
  const { arch } = processor;
  return (
    <div className={styles.page}>
      <Breadcrumb
        trail={[
          { label: "Bonk", to: PATHS.home },
          { label: `${all.nav.download}${all.nav.downloadMore}`, to: PATHS.download },
          { label: ARCH_LABELS[arch] },
        ]}
      />
      <h1>{all.processors.heading(all.processors.names[arch])}</h1>
      <p className="lead">{processorSummary(all, processor)}</p>
      <ProcessorNav current={arch} detected={machine.arch} />
      <section className={styles.section} aria-labelledby="apps-title">
        <h2 id="apps-title">{text.sections.apps}</h2>
        <p className="muted">
          {text.intro(RELEASE.version, dateLabel(RELEASE.published, language))}
        </p>
        <AppDownloads platforms={forProcessor(APPS, arch)} arch={arch} />
      </section>
      <section className={styles.section} aria-labelledby="cli-title">
        <h2 id="cli-title">{text.sections.cli}</h2>
        <p className="muted">{text.sectionTexts.cli}</p>
        <CliArchives platforms={forProcessor(CLIS, arch)} arch={arch} />
      </section>
      <p className={styles.more}>
        {all.processors.managers}{" "}
        <Link to={`${PATHS.download}#terminal`}>{text.sections.terminal}</Link>
      </p>
    </div>
  );
}
