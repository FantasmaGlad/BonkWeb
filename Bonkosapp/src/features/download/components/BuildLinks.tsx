import type { ReactNode } from "react";
import { localLogo } from "../../../data/logos";
import { buildSystem } from "../../../data/platforms";
import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { sizeLabel } from "../../../shared/catalog/format";
import { Logo } from "../../../shared/components/Logo";
import { archLabel } from "../../../shared/machine/processor";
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
  const text = useText().install;
  const language = useLanguage();
  const formats = [...new Set(platform.builds.map((build) => build.format))];
  return (
    <li className={styles.row}>
      <span className={styles.name}>
        {platform.logos.map((logo) => (
          <Logo key={logo} src={localLogo(logo)} size={28} />
        ))}
        <strong>
          <bdi>{name}</bdi>
        </strong>
      </span>
      <span className={styles.format}>
        <bdi>{formats.join(", ")}</bdi>
      </span>
      <span className={styles.builds}>
        {platform.builds.map((build) => (
          <span key={build.name}>
            <a href={build.url} aria-current={build.arch === arch ? "true" : undefined}>
              {archLabel(text, build.arch)}
            </a>{" "}
            <small>
              <bdi>
                {[sizeLabel(build.size, language), buildSystem(platform.os, build)]
                  .filter(Boolean)
                  .join(", ")}
              </bdi>
            </small>
          </span>
        ))}
      </span>
    </li>
  );
}
