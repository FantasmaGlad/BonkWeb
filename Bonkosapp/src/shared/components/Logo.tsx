import styles from "./Logo.module.css";

export function Logo({
  src,
  size = 40,
  eager = false,
}: {
  src: string;
  size?: 28 | 40 | 56;
  eager?: boolean;
}) {
  return (
    <span className={styles.tile} data-size={size}>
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
