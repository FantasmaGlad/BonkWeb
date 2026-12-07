import { processorPath } from "../../../app/routes";
import { ARCH_LABELS } from "../../../data/platforms";
import { PROCESSORS } from "../../../data/processors";
import { useText } from "../../../i18n/I18nProvider";
import { Link } from "../../../router/Link";
import type { Arch } from "../../../types/machine";
import styles from "./ProcessorNav.module.css";

/** One page per processor; the visitor's own is named when the browser tells it. */
export function ProcessorNav({
  current,
  detected,
}: {
  current?: Arch;
  detected: Arch | undefined;
}) {
  const text = useText().processors;
  return (
    <nav className={styles.nav} aria-label={text.nav}>
      <span className={styles.label}>{text.nav}</span>
      <ul>
        {PROCESSORS.map((processor) => (
          <li key={processor.arch}>
            <Link
              to={processorPath(processor)}
              aria-current={processor.arch === current ? "page" : undefined}
            >
              {ARCH_LABELS[processor.arch]}
            </Link>
            {processor.arch === detected ? <small>{` (${text.detected})`}</small> : null}
          </li>
        ))}
      </ul>
    </nav>
  );
}
