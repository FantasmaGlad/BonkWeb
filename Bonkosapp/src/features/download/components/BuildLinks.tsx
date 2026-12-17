import type { ReactNode } from "react";
import { localLogo } from "../../../data/logos";
import { ARCH_LABELS, OS_GROUPS } from "../../../data/platforms";
import { useLanguage } from "../../../i18n/I18nProvider";
import { sizeLabel } from "../../../shared/catalog/format";
import { Logo } from "../../../shared/components/Logo";
import type { Arch } from "../../../types/machine";
import type { Platform } from "../../../types/release";
import styles from "./BuildLinks.module.css";

export function BuildList({ children }: { children: ReactNode }) {
  return <ul className={styles.rows}>{children}</ul>;
}

export function BuildLinks({
  platform,
  name,
  arch,
}: {
  platform: Platform;
  name: string;
  arch: Arch | undefined;
}) {
  const language = useLanguage();
  const archNames = OS_GROUPS.find((group) => group.os === platform.os)?.archNames;
  const formats = [...new Set(platform.builds.map((build) => build.format))];
  return (
    <li className={styles.row}>
      <span className={styles.name}>
        {platform.logos.map((logo) => (
          <Logo key={logo} src={localLogo(logo)} size={28} />
        ))}
        <strong>{name}</strong>
      </span>
      <span className={styles.format}>{formats.join(", ")}</span>
      <span className={styles.builds}>
        {platform.builds.map((build) => (
          <span key={build.name}>
            <a href={build.url} aria-current={build.arch === arch ? "true" : undefined}>
              {ARCH_LABELS[build.arch]}
            </a>{" "}
            <small>
              {[sizeLabel(build.size, language), archNames?.[build.arch]]
                .filter(Boolean)
                .join(", ")}
            </small>
          </span>
        ))}
      </span>
    </li>
  );
}
