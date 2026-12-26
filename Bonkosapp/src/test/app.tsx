import { act, cleanup, render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { Suspense, use } from "react";
import { afterEach, beforeAll, beforeEach, vi } from "vitest";
import { App } from "../app/App";
import { ar } from "../i18n/ar";
import type { Dictionary } from "../i18n/en";
import { en } from "../i18n/en";
import { es } from "../i18n/es";
import { fr } from "../i18n/fr";
import { hi } from "../i18n/hi";
import { LANGUAGES, type Language, splitPath } from "../i18n/language";
import { loadSystemPages } from "../i18n/systemPages";
import { systemPagesAr } from "../i18n/systems/pages/ar";
import { systemPagesEn } from "../i18n/systems/pages/en";
import { systemPagesEs } from "../i18n/systems/pages/es";
import { systemPagesFr } from "../i18n/systems/pages/fr";
import { systemPagesHi } from "../i18n/systems/pages/hi";
import { systemPagesZh } from "../i18n/systems/pages/zh";
import { zh } from "../i18n/zh";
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

function LoadedTexts({ language }: { language: Language }) {
  use(loadSystemPages(language));
  return null;
}

const loadTexts = () =>
  act(async () => {
    render(
      <Suspense>
        {LANGUAGES.map(({ code }) => (
          <LoadedTexts key={code} language={code} />
        ))}
      </Suspense>,
    );
  });

export const prepareAppTests = () => {
  beforeAll(loadTexts);
  beforeAll(cleanup);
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
