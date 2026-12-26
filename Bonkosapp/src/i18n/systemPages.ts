import type { SystemPagesText } from "../types/systemPage";
import { isolated } from "./isolate";
import { languageLoader } from "./languageLoader";

export const loadSystemPages = languageLoader<SystemPagesText>({
  en: () => import("./systems/pages/en").then((module) => module.systemPagesEn),
  fr: () => import("./systems/pages/fr").then((module) => module.systemPagesFr),
  es: () => import("./systems/pages/es").then((module) => module.systemPagesEs),
  zh: () => import("./systems/pages/zh").then((module) => module.systemPagesZh),
  hi: () => import("./systems/pages/hi").then((module) => module.systemPagesHi),
  ar: () => import("./systems/pages/ar").then((module) => isolated(module.systemPagesAr)),
});
