import { localLogo } from "../../../data/logos";
import { PACKAGE_MANAGERS } from "../../../data/packageManagers";
import { useText } from "../../../i18n/I18nProvider";
import { CommandBlock } from "../../../shared/components/CommandBlock";
import { Tabs } from "../../../shared/components/Tabs";
import type { Machine } from "../../../types/machine";
import type { PackageManager } from "../../../types/release";
import { useInstallMethod } from "../hooks/useInstallMethod";
import styles from "./TerminalInstall.module.css";

const TABS = PACKAGE_MANAGERS.map(({ anchor, name, logo }) => ({
  id: anchor,
  label: name,
  icon: localLogo(logo),
}));

function Step({ title, note, value }: { title: string; note?: string; value: string }) {
  return (
    <>
      <h3 className={styles.step}>{title}</h3>
      {note ? <p className={styles.scope}>{note}</p> : null}
      <CommandBlock value={value} />
    </>
  );
}

function Commands({ manager }: { manager: PackageManager }) {
  const text = useText();
  return (
    <>
      <p className={styles.scope}>
        {[manager.scope, manager.status && text.common.status[manager.status]]
          .filter(Boolean)
          .join(". ")}
      </p>
      <Step title={text.install.steps.install} value={manager.install} />
      {manager.script ? (
        <Step
          title={text.install.cliScript}
          note={text.install.scriptText}
          value={manager.script}
        />
      ) : null}
      <Step title={text.install.steps.update} value={manager.update} />
      <Step title={text.install.steps.remove} value={manager.remove} />
    </>
  );
}

export function TerminalInstall({ machine }: { machine: Machine }) {
  const text = useText();
  const { manager, select } = useInstallMethod(machine);
  if (!manager) {
    return null;
  }
  return (
    <Tabs
      label={text.install.sections.terminal}
      tabs={TABS}
      selected={manager.anchor}
      onSelect={select}
      anchored
    >
      <Commands manager={manager} />
    </Tabs>
  );
}
