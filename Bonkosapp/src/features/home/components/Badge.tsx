import styles from "./Badge.module.css";

export function Badge({
  label,
  value,
  href,
  title,
}: {
  label: string;
  value: string;
  href: string;
  title: string;
}) {
  return (
    <a className={styles.badge} href={href} title={title}>
      <span className={styles.label}>{label}</span> <span className={styles.value}>{value}</span>
    </a>
  );
}
