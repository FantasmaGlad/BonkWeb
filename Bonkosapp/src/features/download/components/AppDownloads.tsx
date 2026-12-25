import { OS_GROUPS } from "../../../data/platforms";
import { useText } from "../../../i18n/I18nProvider";
import type { Arch } from "../../../types/machine";
import type { Platform } from "../../../types/release";
import styles from "./AppDownloads.module.css";
import { BuildLinks, BuildList } from "./BuildLinks";

export function AppDownloads({
  platforms,
  arch,
}: {
  platforms: readonly Platform[];
  arch: Arch | undefined;
}) {
  const text = useText();
  return (
    <>
      {OS_GROUPS.map((group) => {
        const listed = platforms.filter((platform) => platform.os === group.os);
        return listed.length ? (
          <section key={group.os} className={styles.group} aria-labelledby={`os-${group.os}`}>
            <h3 id={`os-${group.os}`}>
              <bdi>{group.name}</bdi>
            </h3>
            {text.install.osNote[group.os] ? (
              <p className={styles.status}>{text.install.osNote[group.os]}</p>
            ) : null}
            <BuildList>
              {listed.map((platform) => (
                <BuildLinks
                  key={platform.id}
                  platform={platform}
                  name={
                    platform.name ?? (platform.distros ? text.install.anyDistribution : group.name)
                  }
                  arch={arch}
                />
              ))}
            </BuildList>
          </section>
        ) : null;
      })}
    </>
  );
}
