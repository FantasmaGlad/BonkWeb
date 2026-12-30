import { useState } from "react";
import { useLanguage } from "../../../i18n/I18nProvider";
import { useLoaded } from "../../../shared/hooks/useLoaded";
import styles from "./Film.module.css";
import { loadFilm } from "./loadFilm";

export function GuideFilm() {
  const language = useLanguage();
  const [loading] = useState(() => ({ film: loadFilm(language) }));
  const { FilmPlayer, text } = useLoaded(loading.film);
  return (
    <div className={styles.place}>
      <FilmPlayer text={text} />
    </div>
  );
}
