import type { ReactNode } from "react";
import styles from "./FirstScreen.module.css";

export function FirstScreen({
  labelledBy,
  next,
  nextLabel,
  children,
}: {
  labelledBy: string;
  next: string;
  nextLabel: string;
  children: ReactNode;
}) {
  return (
    <section className={styles.screen} aria-labelledby={labelledBy}>
      <div className={styles.body}>{children}</div>
      <a className={styles.scroll} href={`#${next}`}>
        <span className="visually-hidden">{nextLabel}</span>
      </a>
    </section>
  );
}
