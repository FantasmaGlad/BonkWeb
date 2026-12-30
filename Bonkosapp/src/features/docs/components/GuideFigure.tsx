import { InlineText } from "../../../shared/components/InlineText";
import type { Figure, FigureBlock, Shape } from "../../../types/guide";
import styles from "./GuideFigure.module.css";

const NARROW = "(max-width: 40rem)";
const DARK = "(prefers-color-scheme: dark)";

const sourcesOf = ({ light, dark }: Figure) =>
  [
    { media: `${NARROW} and ${DARK}`, shape: dark?.narrow },
    { media: NARROW, shape: light.narrow },
    { media: DARK, shape: dark?.wide },
  ].flatMap(({ media, shape }) => (shape ? [{ media, shape }] : []));

const attributesOf = ({ src, dense, width, height }: Shape) => ({
  width,
  height,
  ...(dense
    ? {
        srcSet: `${src} ${width}w, ${dense} ${2 * width}w`,
        sizes: `(max-width: ${width}px) 100vw, ${width}px`,
      }
    : { srcSet: src }),
});

export function GuideFigure({ block, first }: { block: FigureBlock; first: boolean }) {
  const { figure, alt, caption } = block;
  return (
    <figure className={styles.figure}>
      <picture>
        {sourcesOf(figure).map(({ media, shape }) => (
          <source key={media} media={media} {...attributesOf(shape)} />
        ))}
        <img
          loading={first ? "eager" : "lazy"}
          {...attributesOf(figure.light.wide)}
          src={figure.light.wide.src}
          alt={alt}
        />
      </picture>
      <figcaption>
        <InlineText text={caption} />
      </figcaption>
    </figure>
  );
}
