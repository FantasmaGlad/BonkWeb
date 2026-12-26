import { isolated } from "./isolate";
import { languageLoader } from "./languageLoader";

export type CommandTexts = Readonly<Record<string, string>>;

const inData = async (): Promise<CommandTexts> => ({});

export const loadCommandTexts = languageLoader<CommandTexts>({
  en: inData,
  fr: inData,
  es: () => import("./commands/es").then((module) => module.commandTextsEs),
  zh: () => import("./commands/zh").then((module) => module.commandTextsZh),
  hi: () => import("./commands/hi").then((module) => module.commandTextsHi),
  ar: () => import("./commands/ar").then((module) => isolated(module.commandTextsAr)),
});
