import type { GuidePagesText } from "../types/guide";
import { isolated } from "./isolate";
import { languageLoader } from "./languageLoader";

export const loadGuidePages = languageLoader<GuidePagesText>({
  en: () => import("./guides/en").then((module) => module.guidePagesEn),
  fr: () => import("./guides/fr").then((module) => module.guidePagesFr),
  es: () => import("./guides/es").then((module) => module.guidePagesEs),
  zh: () => import("./guides/zh").then((module) => module.guidePagesZh),
  hi: () => import("./guides/hi").then((module) => module.guidePagesHi),
  ar: () => import("./guides/ar").then((module) => isolated(module.guidePagesAr)),
});
