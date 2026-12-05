import { cleanup, render, screen, within } from "@testing-library/react";
import axe from "axe-core";
import { afterEach, beforeEach, vi } from "vitest";
import { App } from "../app/App";
import { serveCatalog } from "./fixtures";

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
  return render(<App />);
};
