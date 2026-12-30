import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { LANGUAGES } from "../../i18n/language";
import { GUIDE_TEXTS } from "../../test/app";
import { webpSize } from "../../test/webp";
import type { FigureBlock, GuidePart } from "../../types/guide";
import { GUIDE_PAGES } from "../guidePages";
import { figureEn } from "./en";
import { FIGURE_SIZES, type FigureId, type FigureLanguage, figuresOf } from "./figure";

const FOLDER = "src/assets/figures";
const WIDEST = 1200;
const COMPUTER_LIMIT = 200_000;
const PHONE_LIMIT = 170_000;

const files = readdirSync(FOLDER).toSorted();
const bytesOf = (name: string): Buffer => readFileSync(`${FOLDER}/${name}.webp`);

const names = Object.entries(FIGURE_SIZES).flatMap(([id, languages]) =>
  Object.entries(languages).flatMap(([language, { dark, wide, narrow }]) =>
    (dark ? ["light", "dark"] : ["light"]).flatMap((theme) => {
      const name = `${id}-${language}-${theme}`;
      return [
        { name: `${name}-wide`, size: wide, times: 1 },
        { name: `${name}-wide-2x`, size: wide, times: 2 },
        ...(narrow ? [{ name: `${name}-narrow`, size: narrow, times: 2 }] : []),
      ];
    }),
  ),
);

const figuresIn = (parts: readonly GuidePart[]): FigureBlock[] =>
  parts.flatMap(({ blocks }) =>
    blocks.flatMap((block) => (block.kind === "figure" ? [block] : [])),
  );
const shown = LANGUAGES.flatMap(({ code }) =>
  GUIDE_PAGES.map((guide) => ({ code, guide, blocks: figuresIn(GUIDE_TEXTS[code][guide].parts) })),
);
const captured = (code: string): FigureLanguage => (code === "fr" ? "fr" : "en");

describe("images of the guides", () => {
  it("are all described, and no other file is kept", () => {
    expect(files).toEqual(names.map(({ name }) => `${name}.webp`).toSorted());
  });

  it.each(names)("$name has the size it is given", ({ name, size, times }) => {
    expect(size.width).toBeLessThanOrEqual(WIDEST);
    expect(webpSize(bytesOf(name))).toEqual({
      width: size.width * times,
      height: size.height * times,
    });
  });

  it.each(LANGUAGES)("each serve a guide ($code)", ({ code }) => {
    const used = shown
      .filter((page) => page.code === code)
      .flatMap(({ blocks }) => blocks.map(({ figure }) => figure.id));
    expect(new Set(used)).toEqual(new Set(Object.keys(FIGURE_SIZES)));
  });

  it("say what they show and what to do, once each", () => {
    for (const { code, guide, blocks } of shown) {
      const said = blocks.flatMap(({ alt, caption }) => [alt, caption]);
      expect(said.every((text) => text.trim() !== "")).toBe(true);
      expect(new Set(said).size, `${code} ${guide}`).toBe(said.length);
      expect(blocks.map(({ alt }) => alt).join()).not.toMatch(/[`[]/);
    }
  });

  it("show the window in French to French readers, in English to the others", () => {
    for (const { code, blocks } of shown) {
      for (const { figure } of blocks) {
        expect(figure.light.wide.src).toContain(`${figure.id}-${captured(code)}-light-wide`);
      }
    }
  });

  it("are refused without their file", () => {
    expect(() => figuresOf("en", {})("write-drive")).toThrow(
      "write-drive-en-light-wide.webp: no such image",
    );
    expect(figureEn("write-drive").dark?.wide.dense).toContain("write-drive-en-dark-wide-2x");
  });

  it.each(shown.filter(({ blocks }) => blocks.length > 0))(
    "keep the page light ($code, $guide)",
    ({ code, blocks }) => {
      const weigh = (id: FigureId, theme: string, shape: string) =>
        bytesOf(`${id}-${captured(code)}-${theme}-${shape}`).length;
      for (const theme of ["light", "dark"] as const) {
        const weights = blocks.map(({ figure }) => {
          const drawn = figure[theme] ? theme : "light";
          return {
            computer: weigh(figure.id, drawn, "wide-2x"),
            phone: weigh(figure.id, drawn, figure.light.narrow ? "narrow" : "wide-2x"),
          };
        });
        const total = (screen: "computer" | "phone") =>
          weights.reduce((sum, weight) => sum + weight[screen], 0);
        expect(total("computer")).toBeLessThanOrEqual(COMPUTER_LIMIT);
        expect(total("phone")).toBeLessThanOrEqual(PHONE_LIMIT);
      }
    },
  );
});
