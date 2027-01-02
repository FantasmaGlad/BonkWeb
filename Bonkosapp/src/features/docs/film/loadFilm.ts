import { isolated } from "../../../i18n/isolate";
import { languageLoader } from "../../../i18n/languageLoader";
import type { FilmText } from "../../../types/film";

const played = async (loading: Promise<FilmText>) => {
  const [text, { FilmPlayer }] = await Promise.all([loading, import("./FilmPlayer")]);
  return { text, FilmPlayer };
};

export const loadFilm = languageLoader({
  en: () => played(import("../../../i18n/films/en").then((module) => module.filmTextEn)),
  fr: () => played(import("../../../i18n/films/fr").then((module) => module.filmTextFr)),
  es: () => played(import("../../../i18n/films/es").then((module) => module.filmTextEs)),
  zh: () => played(import("../../../i18n/films/zh").then((module) => module.filmTextZh)),
  hi: () => played(import("../../../i18n/films/hi").then((module) => module.filmTextHi)),
  ar: () => played(import("../../../i18n/films/ar").then((module) => isolated(module.filmTextAr))),
});
