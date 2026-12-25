import { cleanup, render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, beforeEach, vi } from "vitest";
import { App } from "../app/App";
import { ar } from "../i18n/ar";
import type { Dictionary } from "../i18n/en";
import { en } from "../i18n/en";
import { es } from "../i18n/es";
import { fr } from "../i18n/fr";
import { hi } from "../i18n/hi";
import { type Language, splitPath } from "../i18n/language";
import { zh } from "../i18n/zh";
import { serveCatalog } from "./fixtures";

export const DICTIONARIES: Record<Language, Dictionary> = { en, fr, es, zh, hi, ar };

export const prepareAppTests = () => {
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
