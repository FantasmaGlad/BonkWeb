import { type KeyboardEvent, useContext, useId, useRef } from "react";
import { useText } from "../../../i18n/I18nProvider";
import { cx } from "../../../shared/components/classes";
import { InlineText } from "../../../shared/components/InlineText";
import { DetectionContext } from "../../../shared/hooks/useOsDetection";
import type { FilmText } from "../../../types/film";
import styles from "./Film.module.css";
import { FilmBar } from "./FilmBar";
import { FilmVideo } from "./FilmVideo";
import { usePlayback } from "./playback";
import { canFillScreen, useFullScreen } from "./screen";

export function FilmPlayer({ text }: { text: FilmText }) {
  const inBrowser = useContext(DetectionContext);
  const { loadFailed } = useText().common;
  const said = useId();
  const frame = useRef<HTMLElement>(null);
  const playback = usePlayback(text.film.seconds);
  const screen = useFullScreen(frame, playback.video);
  const press = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && screen.full) {
      screen.toggle();
    } else {
      playback.press(event);
    }
  };
  return (
    <figure className={styles.film}>
      <section ref={frame} className={styles.player} aria-label={text.label} onKeyDown={press}>
        <FilmVideo text={text} playback={playback} controls={!inBrowser} describedBy={said} />
        <div className={cx(styles.bar, !inBrowser && styles.waiting)}>
          <FilmBar
            text={text}
            playback={playback}
            screen={!inBrowser || canFillScreen() ? screen : undefined}
          />
        </div>
      </section>
      {playback.failed ? (
        <p role="alert" className="notice">
          {loadFailed}
        </p>
      ) : null}
      <figcaption id={said}>
        <InlineText text={text.description} />
      </figcaption>
    </figure>
  );
}
