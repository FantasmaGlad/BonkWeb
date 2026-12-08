import styles from "./button.module.css";
import { cx } from "./classes";

export const buttonClass = (variant: "primary" | "secondary", large = false): string =>
  cx(styles.button, styles[variant], large && styles.large);
