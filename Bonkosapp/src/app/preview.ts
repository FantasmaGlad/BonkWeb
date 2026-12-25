import { SITE } from "../data/links";
import { entryOf, LANGUAGES, type Language, localized } from "../i18n/language";
import type { Route } from "./routes";

export const urlOf = (path: string, language: Language): string =>
  `${SITE}${localized(path, language)}`;

export const alternatesFor = (path: string): string[] => [
  ...LANGUAGES.map(
    ({ code, tag }) => `<link rel="alternate" hreflang="${tag}" href="${urlOf(path, code)}" />`,
  ),
  `<link rel="alternate" hreflang="x-default" href="${urlOf(path, "en")}" />`,
];

type Page = {
  view: Route["view"];
  title: string;
  summary: string;
  url: string;
  language: Language;
};

const WITH_WINDOW: readonly Route["view"][] = ["home", "download"];

const imageOf = (view: Route["view"], language: Language): string =>
  `${SITE}/share/${WITH_WINDOW.includes(view) ? "app-" : ""}${language}.png`;

export const previewFor = ({ view, title, summary, url, language }: Page): string[] => [
  `<meta property="og:type" content="website" />`,
  `<meta property="og:site_name" content="Bonk" />`,
  `<meta property="og:title" content="${title}" />`,
  `<meta property="og:description" content="${summary}" />`,
  `<meta property="og:url" content="${url}" />`,
  `<meta property="og:locale" content="${entryOf(language).locale}" />`,
  ...LANGUAGES.filter(({ code }) => code !== language).map(
    ({ locale }) => `<meta property="og:locale:alternate" content="${locale}" />`,
  ),
  `<meta property="og:image" content="${imageOf(view, language)}" />`,
  `<meta property="og:image:type" content="image/png" />`,
  `<meta property="og:image:width" content="1280" />`,
  `<meta property="og:image:height" content="640" />`,
  `<meta property="og:image:alt" content="${title}" />`,
  `<meta name="twitter:card" content="summary_large_image" />`,
];
