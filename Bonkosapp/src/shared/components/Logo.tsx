import styles from "./Logo.module.css";

export function Logo({
  src,
  size = 40,
  eager = false,
  compact = false,
}: {
  src: string;
  size?: 28 | 40 | 56;
  eager?: boolean;
  compact?: boolean;
}) {
  return (
    <span className={styles.tile} data-size={size} data-compact={compact || undefined}>
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </span>
  );
}
