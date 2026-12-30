import { cleanup, render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, beforeAll, beforeEach, vi } from "vitest";
import { App } from "../app/App";
import { loadFilm } from "../features/docs/film/loadFilm";
import { ar } from "../i18n/ar";
import { loadCommandTexts } from "../i18n/commandTexts";
import type { Dictionary } from "../i18n/en";
import { en } from "../i18n/en";
import { es } from "../i18n/es";
import { fr } from "../i18n/fr";
import { loadGuidePages } from "../i18n/guidePages";
import { guidePagesAr } from "../i18n/guides/ar";
import { guidePagesEn } from "../i18n/guides/en";
import { guidePagesEs } from "../i18n/guides/es";
import { guidePagesFr } from "../i18n/guides/fr";
import { guidePagesHi } from "../i18n/guides/hi";
import { guidePagesZh } from "../i18n/guides/zh";
import { hi } from "../i18n/hi";
import { LANGUAGES, type Language, splitPath } from "../i18n/language";
import { loadPrivacy } from "../i18n/privacyPage";
import { loadSystemPages } from "../i18n/systemPages";
import { systemPagesAr } from "../i18n/systems/pages/ar";
import { systemPagesEn } from "../i18n/systems/pages/en";
import { systemPagesEs } from "../i18n/systems/pages/es";
import { systemPagesFr } from "../i18n/systems/pages/fr";
import { systemPagesHi } from "../i18n/systems/pages/hi";
import { systemPagesZh } from "../i18n/systems/pages/zh";
import { zh } from "../i18n/zh";
import type { GuidePagesText } from "../types/guide";
import type { SystemPagesText } from "../types/systemPage";
import { serveCatalog } from "./fixtures";

export const DICTIONARIES: Record<Language, Dictionary> = { en, fr, es, zh, hi, ar };

export const SYSTEM_TEXTS: Record<Language, SystemPagesText> = {
  en: systemPagesEn,
  fr: systemPagesFr,
  es: systemPagesEs,
  zh: systemPagesZh,
  hi: systemPagesHi,
  ar: systemPagesAr,
};

export const GUIDE_TEXTS: Record<Language, GuidePagesText> = {
  en: guidePagesEn,
  fr: guidePagesFr,
  es: guidePagesEs,
  zh: guidePagesZh,
  hi: guidePagesHi,
  ar: guidePagesAr,
};

const loadTexts = () =>
  Promise.all(
    LANGUAGES.flatMap(({ code }) => [
      loadSystemPages(code),
      loadGuidePages(code),
      loadFilm(code),
      loadCommandTexts(code),
      loadPrivacy(code),
    ]),
  );

export const prepareAppTests = () => {
  beforeAll(loadTexts);
  afterEach(cleanup);
  afterEach(() => vi.unstubAllGlobals());
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal("scrollTo", () => undefined);
    serveCatalog();
  });
};

export const violations = async (container: HTMLElement) =>
  (await axe.run(container, { rules: { "color-contrast": { enabled: false } } })).violations.map(
    (violation) => violation.id,
  );

export const header = () => within(screen.getByRole("navigation", { name: "Bonk" }));

export const open = (address: string) => {
  history.replaceState(null, "", address);
  return render(<App text={DICTIONARIES[splitPath(location.pathname).language]} />);
};
