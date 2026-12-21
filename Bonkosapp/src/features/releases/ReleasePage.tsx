import { PATHS, releasePath } from "../../app/routes";
import { usePageTitle } from "../../app/usePageTitle";
import { HISTORY, neighbors } from "../../data/history";
import { checksums, releaseNotes } from "../../data/links";
import { APP_PLATFORMS, CLI_PLATFORMS } from "../../data/platforms";
import { resolvePlatforms } from "../../data/releases";
import { useLanguage, useText } from "../../i18n/I18nProvider";
import { Link } from "../../router/Link";
import { dateLabel } from "../../shared/catalog/format";
import { Breadcrumb } from "../../shared/components/Breadcrumb";
import { useOsDetection } from "../../shared/hooks/useOsDetection";
import type { ReleaseFiles } from "../../types/release";
import { AppDownloads } from "../download/components/AppDownloads";
import { CliArchives } from "../download/components/CliArchives";
import { Releases } from "./Releases";
import styles from "./Releases.module.css";

export function ReleasePage({ version }: { version: string }) {
  const release = HISTORY.find((candidate) => candidate.version === version);
  usePageTitle(release ? { view: "release", version } : { view: "releases" });
  return release ? <Files release={release} /> : <Releases />;
}

function Files({ release }: { release: ReleaseFiles }) {
  const all = useText();
  const text = all.releases;
  const language = useLanguage();
  const { arch } = useOsDetection();
  return (
    <div className={styles.page}>
      <Breadcrumb
        trail={[
          { label: "Bonk", to: PATHS.home },
          { label: all.nav.releases, to: PATHS.releases },
          { label: release.version },
        ]}
      />
      <h1>{`Bonk ${release.version}`}</h1>
      <p className="lead">
        {all.install.intro(release.version, dateLabel(release.published, language))}{" "}
        <a href={releaseNotes(release.tag)}>{text.notes}</a>,{" "}
        <a href={checksums(release.tag)}>SHA256SUMS</a>
      </p>
      <Neighbours version={release.version} />
      <section className={styles.section} aria-labelledby="apps-title">
        <h2 id="apps-title">{all.install.sections.apps}</h2>
        <AppDownloads platforms={resolvePlatforms(APP_PLATFORMS, release)} arch={arch} />
      </section>
      <section className={styles.section} aria-labelledby="cli-title">
        <h2 id="cli-title">{all.install.sections.cli}</h2>
        <CliArchives platforms={resolvePlatforms(CLI_PLATFORMS, release)} arch={arch} />
      </section>
    </div>
  );
}

function Neighbours({ version }: { version: string }) {
  const text = useText().releases;
  const { newer, older } = neighbors(HISTORY, version);
  const steps = [
    { label: text.older, release: older },
    { label: text.newer, release: newer },
  ];
  return (
    <nav className={styles.neighbors} aria-label={text.neighbors}>
      <ul>
        {steps.map(({ label, release }) =>
          release ? (
            <li key={label}>
              <span>{label}</span>{" "}
              <Link to={releasePath(release.version)}>{`Bonk ${release.version}`}</Link>
            </li>
          ) : null,
        )}
      </ul>
    </nav>
  );
}
