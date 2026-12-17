import { localLogo } from "../../../data/logos";
import { CHANNELS, isPublished } from "../../../data/packageManagers";
import { useText } from "../../../i18n/I18nProvider";
import { CommandBlock } from "../../../shared/components/CommandBlock";
import { Tabs } from "../../../shared/components/Tabs";
import type { Machine } from "../../../types/machine";
import type { ComingManager, PackageManager } from "../../../types/release";
import { useInstallMethod } from "../hooks/useInstallMethod";
import styles from "./TerminalInstall.module.css";

const TABS = CHANNELS.map(({ anchor, name, logo }) => ({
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

function Coming({ channel }: { channel: ComingManager }) {
  const text = useText();
  return (
    <p className={styles.scope}>
      {channel.scope} ·{" "}
      <a href={channel.review} aria-label={`${channel.name}: ${text.install.coming}`}>
        {text.install.coming}
      </a>
    </p>
  );
}

export function TerminalInstall({ machine }: { machine: Machine }) {
  const text = useText();
  const { channel, select } = useInstallMethod(machine);
  if (!channel) {
    return null;
  }
  return (
    <Tabs
      label={text.install.sections.terminal}
      tabs={TABS}
      selected={channel.anchor}
      onSelect={select}
      anchored
    >
      {isPublished(channel) ? <Commands manager={channel} /> : <Coming channel={channel} />}
    </Tabs>
  );
}
