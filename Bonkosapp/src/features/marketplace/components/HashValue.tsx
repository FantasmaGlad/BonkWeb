import styles from "./HashValue.module.css";

export function HashValue({ sha256 }: { sha256: string }) {
  return <code className={styles.value}>{sha256}</code>;
}
