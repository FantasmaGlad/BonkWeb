import type { GuideVideo } from "../../../types/guide";
import styles from "./GuideFigure.module.css";

export function GuideFilm({ video }: { video: GuideVideo }) {
  const { sources, poster, width, height, label } = video;
  return (
    <video
      className={styles.film}
      controls
      muted
      playsInline
      preload="none"
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
    >
      {sources.map(({ src, type }) => (
        <source key={src} src={src} type={type} />
      ))}
    </video>
  );
}
