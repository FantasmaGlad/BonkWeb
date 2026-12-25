import type { Dictionary } from "./en";
import { isolated } from "./isolate";
import type { Language } from "./language";

const LOADERS: Record<Language, () => Promise<Dictionary>> = {
  en: () => import("./en").then((module) => module.en),
  fr: () => import("./fr").then((module) => module.fr),
  es: () => import("./es").then((module) => module.es),
  zh: () => import("./zh").then((module) => module.zh),
  hi: () => import("./hi").then((module) => module.hi),
  ar: () => import("./ar").then((module) => isolated(module.ar)),
};

export const loadDictionary = (language: Language): Promise<Dictionary> => LOADERS[language]();
