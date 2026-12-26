import type { SystemPagesText } from "../types/systemPage";
import { isolated } from "./isolate";
import type { Language } from "./language";

const LOADERS: Record<Language, () => Promise<SystemPagesText>> = {
  en: () => import("./systems/pages/en").then((module) => module.systemPagesEn),
  fr: () => import("./systems/pages/fr").then((module) => module.systemPagesFr),
  es: () => import("./systems/pages/es").then((module) => module.systemPagesEs),
  zh: () => import("./systems/pages/zh").then((module) => module.systemPagesZh),
  hi: () => import("./systems/pages/hi").then((module) => module.systemPagesHi),
  ar: () => import("./systems/pages/ar").then((module) => isolated(module.systemPagesAr)),
};

const loaded = new Map<Language, SystemPagesText | Promise<SystemPagesText>>();

export const loadSystemPages = (language: Language): SystemPagesText | Promise<SystemPagesText> => {
  const known = loaded.get(language);
  if (known) {
    return known;
  }
  const loading = LOADERS[language]().then(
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
