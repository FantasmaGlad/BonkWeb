import type { Language } from "./language";

export const languageLoader = <T>(loaders: Record<Language, () => Promise<T>>) => {
  const loaded = new Map<Language, T | Promise<T>>();
  return (language: Language): T | Promise<T> => {
    const known = loaded.get(language);
    if (known) {
      return known;
    }
    const loading = loaders[language]().then(
      (texts) => {
        loaded.set(language, texts);
        return texts;
      },
      (error) => {
        loaded.delete(language);
        throw error;
      },
    );
    loaded.set(language, loading);
    return loading;
  };
};
