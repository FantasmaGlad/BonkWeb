import { type KeyboardEvent, type ReactNode, useId } from "react";
import { Logo } from "./Logo";
import styles from "./Tabs.module.css";

type Tab = { id: string; label: string; icon?: string };

const nextTab = (tabs: readonly Tab[], selected: string, key: string): Tab | undefined => {
  const step = key === "ArrowRight" ? 1 : key === "ArrowLeft" ? -1 : 0;
  const index = tabs.findIndex((tab) => tab.id === selected);
  return step ? tabs[(index + step + tabs.length) % tabs.length] : undefined;
};

export function Tabs({
  label,
  tabs,
  selected,
  onSelect,
  anchored = false,
  children,
}: {
  label: string;
  tabs: readonly Tab[];
  selected: string;
  onSelect: (id: string) => void;
  anchored?: boolean;
  children: ReactNode;
}) {
  const base = useId();
  const tabId = (id: string) => (anchored ? id : `${base}-${id}`);
  const move = (event: KeyboardEvent<HTMLButtonElement>) => {
    const next = nextTab(tabs, selected, event.key);
    if (next) {
      onSelect(next.id);
      document.getElementById(tabId(next.id))?.focus();
    }
  };
  return (
    <>
      <div className={styles.list} role="tablist" aria-label={label}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={tabId(tab.id)}
            type="button"
            role="tab"
            aria-selected={tab.id === selected}
            aria-controls={`${base}-panel`}
            tabIndex={tab.id === selected ? 0 : -1}
            onClick={() => onSelect(tab.id)}
            onKeyDown={move}
          >
            {tab.icon ? <Logo src={tab.icon} size={28} /> : null}
            <bdi>{tab.label}</bdi>
          </button>
        ))}
      </div>
      <div
        id={`${base}-panel`}
        className={styles.panel}
        role="tabpanel"
        aria-labelledby={tabId(selected)}
      >
        {children}
      </div>
    </>
  );
}
