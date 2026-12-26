import type { PrivacyText } from "../types/privacy";
import { isolated } from "./isolate";
import { languageLoader } from "./languageLoader";

export const loadPrivacy = languageLoader<PrivacyText>({
  en: () => import("./privacy/en").then((module) => module.privacyEn),
  fr: () => import("./privacy/fr").then((module) => module.privacyFr),
  es: () => import("./privacy/es").then((module) => module.privacyEs),
  zh: () => import("./privacy/zh").then((module) => module.privacyZh),
  hi: () => import("./privacy/hi").then((module) => module.privacyHi),
  ar: () => import("./privacy/ar").then((module) => isolated(module.privacyAr)),
});
