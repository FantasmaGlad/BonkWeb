import { useLanguage } from "../../../i18n/I18nProvider";
import { wholeNumber } from "../../../shared/catalog/format";
import { buttonClass } from "../../../shared/components/button";
import { cx } from "../../../shared/components/classes";
import type { FilmText } from "../../../types/film";
import styles from "./Film.module.css";
import type { Playback } from "./playback";
import type { FullScreen } from "./screen";

const SPEEDS = [1, 1.5, 2];

const clock = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

type Props = { text: FilmText; playback: Playback; screen: FullScreen | undefined };

export function FilmBar({ text, playback, screen }: Props) {
  const { controls, film } = text;
  const { playing, time, toggle, seek } = playback;
  const position = `${clock(time)} / ${clock(film.seconds)}`;
  return (
    <>
      <button type="button" className={cx(buttonClass("primary"), styles.play)} onClick={toggle}>
        {playing ? controls.pause : controls.play}
      </button>
      <input
        type="range"
        dir="ltr"
        className={styles.position}
        min={0}
        max={film.seconds}
        step={0.1}
        value={time}
        aria-label={controls.position}
        aria-valuetext={position}
        onChange={(event) => seek(event.target.valueAsNumber)}
      />
      <span dir="ltr" className={styles.time}>
        {position}
      </span>
      <Speeds label={controls.speed} playback={playback} />
      {screen ? (
        <button
          type="button"
          className={cx(buttonClass("secondary"), styles.full)}
          aria-pressed={screen.full}
          onClick={screen.toggle}
        >
          {controls.full}
        </button>
      ) : null}
    </>
  );
}

function Speeds({ label, playback }: { label: string; playback: Playback }) {
  const language = useLanguage();
  return (
    <fieldset className={styles.speeds} aria-label={label}>
      {SPEEDS.map((speed) => (
        <button
          key={speed}
          type="button"
          dir="ltr"
          aria-pressed={speed === playback.rate}
          onClick={() => playback.setSpeed(speed)}
        >
          {wholeNumber(speed, language)}×
        </button>
      ))}
    </fieldset>
  );
}
