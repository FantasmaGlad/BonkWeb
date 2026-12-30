import { useLanguage } from "../../../i18n/I18nProvider";
import { entryOf } from "../../../i18n/language";
import type { FilmText } from "../../../types/film";
import type { Playback } from "./playback";

type Props = { text: FilmText; playback: Playback; controls: boolean; describedBy: string };

export function FilmVideo({ text: { film, label }, playback, controls, describedBy }: Props) {
  const { tag } = entryOf(useLanguage());
  return (
    <video
      ref={playback.video}
      src={film.video}
      controls={controls}
      playsInline
      preload={controls ? "none" : "metadata"}
      poster={film.poster}
      width={film.width}
      height={film.height}
      aria-label={label}
      aria-describedby={describedBy}
      {...playback.events}
    >
      <track default kind="captions" src={film.track} srcLang={tag} />
    </video>
  );
}
