export const LANGUAGES = [
  { code: "en", tag: "en", locale: "en_US", name: "English", label: "Language", dir: "ltr" },
  { code: "fr", tag: "fr", locale: "fr_FR", name: "Français", label: "Langue", dir: "ltr" },
  { code: "es", tag: "es", locale: "es_ES", name: "Español", label: "Idioma", dir: "ltr" },
  { code: "zh", tag: "zh-Hans", locale: "zh_CN", name: "简体中文", label: "语言", dir: "ltr" },
  { code: "hi", tag: "hi", locale: "hi_IN", name: "हिन्दी", label: "भाषा", dir: "ltr" },
  { code: "ar", tag: "ar", locale: "ar_AR", name: "العربية", label: "اللغة", dir: "rtl" },
] as const;

export type LanguageEntry = (typeof LANGUAGES)[number];
export type Language = LanguageEntry["code"];
export type LocalText = { en: string } & Partial<Record<Language, string>>;

export const entryOf = (code: Language): LanguageEntry =>
  LANGUAGES.find((entry) => entry.code === code) ?? LANGUAGES[0];

export const localized = (path: string, code: Language): string =>
  code === "en" ? path : `/${code}${path}`;

export const splitPath = (path: string): { language: Language; path: string } => {
  const [, first = ""] = path.split("/");
  const entry = LANGUAGES.find(({ code }) => code !== "en" && code === first);
  return entry
    ? { language: entry.code, path: path.slice(first.length + 1) || "/" }
    : { language: "en", path };
};

export const said = (text: LocalText, language: Language): string => text[language] ?? text.en;
