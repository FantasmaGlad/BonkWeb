import { PACKAGE_MANAGERS, REPOSITORIES, SCRIPTS } from "../../../data/packageManagers";
import { CLIS } from "../../../data/releases";
import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { listLabel } from "../../../shared/catalog/format";
import { CommandBlock } from "../../../shared/components/CommandBlock";
import type { Arch } from "../../../types/machine";
import { CliArchives } from "./CliArchives";
import styles from "./CliOnly.module.css";

const TERMUX = CLIS.some((platform) => platform.id === "cli-termux");

const namesWhere = (swaps: boolean) =>
  REPOSITORIES.filter((manager) => manager.swaps === swaps).map(({ name }) => name);

export function CliOnly({ arch }: { arch: Arch | undefined }) {
  const text = useText().install;
  const language = useLanguage();
  return (
    <>
      <h3 className={styles.title}>{text.cliScript}</h3>
      <p className={styles.note}>{text.cliScriptText}</p>
      <dl className={styles.commands}>
        {(["unix", "windows"] as const).map((system) => (
          <div key={system}>
            <dt>{text[system]}</dt>
            <dd>
              <CommandBlock value={SCRIPTS[system].install} />
            </dd>
          </div>
        ))}
        {TERMUX ? (
          <div>
            <dt>{text.termux}</dt>
            <dd>
              <p className={styles.note}>{text.termuxText}</p>
              <CommandBlock value={SCRIPTS.termux.install} />
            </dd>
          </div>
        ) : null}
      </dl>
      <h3 className={styles.title}>{text.cliPackages}</h3>
      <p className={styles.note}>
        {text.cliSwitch(
          listLabel(namesWhere(true), language),
          listLabel(namesWhere(false), language),
        )}
      </p>
      <dl className={styles.commands}>
        {PACKAGE_MANAGERS.map((manager) => (
          <div key={manager.id}>
            <dt>{manager.name}</dt>
            <dd>
              <CommandBlock value={manager.cli} />
            </dd>
          </div>
        ))}
      </dl>
      <h3 className={styles.title}>{text.cliArchives}</h3>
      <CliArchives platforms={CLIS} arch={arch} />
    </>
  );
}
