import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PRIVACY_DATE } from "../data/privacy";
import { isolated } from "../i18n/isolate";
import { LANGUAGES, type Language, localized } from "../i18n/language";
import { privacyAr } from "../i18n/privacy/ar";
import { privacyEn } from "../i18n/privacy/en";
import { privacyEs } from "../i18n/privacy/es";
import { privacyFr } from "../i18n/privacy/fr";
import { privacyHi } from "../i18n/privacy/hi";
import { privacyZh } from "../i18n/privacy/zh";
import { dateLabel } from "../shared/catalog/format";
import { parseInline } from "../shared/text/inline";
import { DICTIONARIES, open, prepareAppTests, violations } from "../test/app";
import { shapeOf, textsOf } from "../test/commands";
import { fixedParts, numbers } from "../test/translation";
import type { PrivacyText } from "../types/privacy";
import { PATHS } from "./routes";

prepareAppTests();

const POLICIES: Record<Language, PrivacyText> = {
  en: privacyEn,
  fr: privacyFr,
  es: privacyEs,
  zh: privacyZh,
  hi: privacyHi,
  ar: privacyAr,
};
const visible = (text: string): string =>
  parseInline(text)
    .map((part) => part.text)
    .join("");
const said = ({ intro, parts }: PrivacyText): string[] => [
  intro,
  ...parts.flatMap(({ title, blocks }) => [title, ...blocks.flatMap(textsOf)]),
];

describe.each(LANGUAGES)("privacy policy ($code)", ({ code }) => {
  const text = DICTIONARIES[code];

  it("names itself, its date and each of its parts", async () => {
    const { container } = open(localized(PATHS.privacy, code));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(text.footer.privacy);
    expect(document.title).toBe(text.titles.privacy);
    expect(container.querySelector("time")?.dateTime).toBe(PRIVACY_DATE);
    expect([...container.querySelectorAll("main section")].map((section) => section.id)).toEqual(
      privacyEn.parts.map(({ id }) => id),
    );
    const shown = container.querySelector("main")?.textContent ?? "";
    const policy = code === "ar" ? isolated(POLICIES.ar) : POLICIES[code];
    for (const sentence of [policy.version(dateLabel(PRIVACY_DATE, code)), ...said(policy)]) {
      expect(shown).toContain(visible(sentence));
    }
    expect(await violations(container)).toEqual([]);
  });

  it("is one link away from the home page", () => {
    open(localized(PATHS.home, code));
    const footer = within(screen.getByRole("contentinfo"));
    expect(footer.getByRole("link", { name: text.footer.privacy }).getAttribute("href")).toBe(
      localized(PATHS.privacy, code),
    );
  });

  it("states the same facts as the English text", () => {
    expect(shapeOf(POLICIES[code].parts)).toEqual(shapeOf(privacyEn.parts));
    const source = said(privacyEn);
    for (const [index, translated] of said(POLICIES[code]).entries()) {
      const original = source[index] ?? "";
      expect(translated.trim(), original).not.toBe("");
      expect(fixedParts(translated), original).toEqual(fixedParts(original));
      expect(numbers(translated), original).toEqual(numbers(original));
    }
  });
});

describe("privacy policy", () => {
  it("names the publisher, both hosts, their addresses and a contact", () => {
    const legal = JSON.stringify(privacyEn.parts.find(({ id }) => id === "legal"));
    for (const fact of [
      "FantasmaGlad",
      "GitHub, Inc., 88 Colin P. Kelly Jr. Street",
      "Cloudflare, Inc., 101 Townsend Street",
      "mailto:support@bonk-os.app",
    ]) {
      expect(legal).toContain(fact);
    }
  });

  it("names the only value that the site keeps in the browser", () => {
    const sources = import.meta.glob("../**/*.{ts,tsx}", {
      query: "?raw",
      import: "default",
      eager: true,
    }) as Record<string, string>;
    const keeping = Object.entries(sources).filter(
      ([path, source]) =>
        !/\btest\b/.test(path) &&
        /document\.cookie|cookieStore|indexedDB|(?:local|session)Storage/.test(source),
    );
    expect(keeping.map(([path]) => path)).toEqual(["../features/home/hooks/useSmartDownload.ts"]);
    const source = keeping[0]?.[1] ?? "";
    expect(source).toContain('const SAVED = "bonk-download";');
    expect(source.match(/Storage\S*/g)).toEqual([
      "Storage.getItem(SAVED);",
      "Storage.setItem(SAVED,",
    ]);
    expect(said(privacyEn).join(" ")).toContain("`bonk-download`");
  });
});
