import { type RefObject, useEffect, useId, useRef, useState } from "react";
import { localLogo } from "../../../data/logos";
import { ARCH_LABELS, OS_GROUPS } from "../../../data/platforms";
import type { Dictionary } from "../../../i18n/en";
import { useText } from "../../../i18n/I18nProvider";
import { Logo } from "../../../shared/components/Logo";
import { Tabs } from "../../../shared/components/Tabs";
import type { Os } from "../../../types/machine";
import type { DownloadChoice, ManagerChoice } from "../hooks/useSmartDownload";
import styles from "./SystemMenu.module.css";

const OS_TABS = OS_GROUPS.map((group) => ({
  id: group.os,
  label: group.name,
  icon: localLogo(group.logo),
}));

type ListProps = {
  choices: readonly DownloadChoice[];
  managers: readonly ManagerChoice[];
  selected: string | undefined;
  onChoose: (id: string) => void;
};

export function SystemMenu({ os: selectedOs, ...list }: ListProps & { os: Os | undefined }) {
  const text = useText();
  const panel = useId();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [os, setOs] = useState<Os | null>(null);
  const shown = os ?? selectedOs ?? "linux";
  const pick = (id: string) => {
    list.onChoose(id);
    setOpen(false);
  };

  useDismiss(open, root, setOpen);

  return (
    <div ref={root} className={styles.menu}>
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={panel}
        onClick={() => setOpen(!open)}
      >
        {text.home.otherSystem}
      </button>
      {open ? (
        <div id={panel} className={styles.panel}>
          <Tabs
            label={text.home.chooseSystem}
            tabs={OS_TABS}
            selected={shown}
            onSelect={(id) => setOs(id as Os)}
          >
            <SystemList os={shown} {...list} onChoose={pick} />
          </Tabs>
        </div>
      ) : null}
    </div>
  );
}

function SystemList({ os, choices, managers, selected, onChoose }: ListProps & { os: Os }) {
  const install = useText().install;
  const groupName = OS_GROUPS.find((group) => group.os === os)?.name;
  const listed = choices.filter((choice) => choice.platform.os === os);
  const fileRow = (choice: DownloadChoice) => (
    <ChoiceRow
      key={choice.id}
      logos={choice.platform.logos}
      name={choiceName(choice, install, groupName)}
      format={choice.build.format}
      arch={ARCH_LABELS[choice.build.arch]}
      pressed={choice.id === selected}
      onChoose={() => onChoose(choice.id)}
    />
  );
  return (
    <ul className={styles.list}>
      {listed.filter((choice) => !isArchive(choice)).map(fileRow)}
      {managers
        .filter(({ manager }) => manager.os === os)
        .map(({ id, manager }) => (
          <ChoiceRow
            key={id}
            logos={manager.distros ?? []}
            name={manager.scope}
            format={manager.name}
            pressed={id === selected}
            onChoose={() => onChoose(id)}
          />
        ))}
      {listed.filter(isArchive).map(fileRow)}
    </ul>
  );
}

const choiceName = (
  { build, platform }: DownloadChoice,
  install: Dictionary["install"],
  groupName: string | undefined,
) =>
  (build.host && install.macHost[build.host]) ??
  platform.name ??
  (platform.distros ? install.anyDistribution : groupName);

/** The archive for any distribution closes the list, after every native package and manager. */
const isArchive = ({ platform }: DownloadChoice) =>
  platform.distros !== undefined && platform.name === undefined;

function useDismiss(
  open: boolean,
  root: RefObject<HTMLDivElement | null>,
  setOpen: (open: boolean) => void,
) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    addEventListener("pointerdown", outside);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("pointerdown", outside);
      removeEventListener("keydown", onKey);
    };
  }, [open, root, setOpen]);
}

function ChoiceRow({
  logos,
  name,
  format,
  arch,
  pressed,
  onChoose,
}: {
  logos: readonly string[];
  name: string | undefined;
  format: string;
  arch?: string;
  pressed: boolean;
  onChoose: () => void;
}) {
  return (
    <li>
      <button type="button" aria-pressed={pressed} onClick={onChoose}>
        <span className={styles.logos}>
          {logos.map((logo) => (
            <Logo key={logo} src={localLogo(logo)} size={28} />
          ))}
        </span>
        <span className={styles.name}>{name}</span>
        <span className={styles.format}>{format}</span>
        <span className={styles.arch}>{arch}</span>
      </button>
    </li>
  );
}
