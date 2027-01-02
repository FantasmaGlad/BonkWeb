import { useText } from "../../i18n/I18nProvider";
import { useClipboard } from "../hooks/useClipboard";
import styles from "./CopyButton.module.css";

export function CopyButton({
  value,
  label,
  failed,
}: {
  value: string;
  label?: string;
  failed?: string;
}) {
  const { copy: idle, copied, copyFailed } = useText().common;
  const { outcome, copy } = useClipboard();
  const done = outcome === "copied";
  return (
    <span className={`scripted ${styles.copy}`}>
      <button
        type="button"
        className="steady"
        aria-label={done ? undefined : label}
        data-other={done ? idle : copied}
        onClick={() => copy(value)}
      >
        {done ? copied : idle}
      </button>
      <span role="status" className={done ? "visually-hidden" : styles.failed}>
        {done ? copied : outcome === "failed" ? (failed ?? copyFailed) : null}
      </span>
    </span>
  );
}
