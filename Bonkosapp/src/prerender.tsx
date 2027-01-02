import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { headFor, isIndexed } from "./app/meta";
import { NOT_FOUND_ROUTE, PATHS, pathOf, type Route, type View } from "./app/routes";
import { FILMED_GUIDE, GUIDE_PAGES } from "./data/guidePages";
import { HISTORY } from "./data/history";
import { SOURCE } from "./data/links";
import { PROCESSORS } from "./data/processors";
import { RELEASE } from "./data/releases";
import { SYSTEM_PAGES } from "./data/systemPages";
import { loadFilm } from "./features/docs/film/loadFilm";
import type { Dictionary } from "./i18n/en";
import { loadGuidePages } from "./i18n/guidePages";
import { LANGUAGES, type Language, localized } from "./i18n/language";
import { loadSystemPages } from "./i18n/systemPages";
import { DetectionContext } from "./shared/hooks/useOsDetection";
import type { Catalog } from "./types/catalog";

export { loadCatalog } from "./data/catalogService";
export { loadDictionary } from "./i18n/dictionaries";
export { entryOf } from "./i18n/language";

export type Page = {
  route: Route;
  language: Language;
  path: string;
  modified?: string | undefined;
};

const ROUTES: readonly { route: Route; modified?: string | undefined }[] = [
  ...(Object.keys(PATHS) as View[]).map((view) => ({ route: { view } })),
  ...SYSTEM_PAGES.map(({ id }) => ({ route: { view: "system" as const, system: id } })),
  ...GUIDE_PAGES.map((guide) => ({ route: { view: "guide" as const, guide } })),
  ...PROCESSORS.map((processor) => ({ route: { view: "processor" as const, processor } })),
  ...HISTORY.map(({ version, published }) => ({
    route: { view: "release" as const, version },
    modified: published,
  })),
];

export const PAGES: readonly Page[] = LANGUAGES.flatMap(({ code }) =>
  ROUTES.map(({ route, modified }) => ({
    route,
    language: code,
    path: localized(pathOf(route), code),
    modified,
  })),
);

export const NOT_FOUND: Page = {
  route: NOT_FOUND_ROUTE,
  language: "en",
  path: pathOf(NOT_FOUND_ROUTE),
};

const visitorTextsOf = (text: Dictionary): readonly string[] => [
  text.common.catalogFailed,
  text.common.loadFailed,
  text.home.detected,
  text.home.unknown,
  text.home.otherDevice,
  `(${text.processors.detected})`,
];

export const visitorTexts = (html: string, text: Dictionary): string[] =>
  visitorTextsOf(text).filter((said) => html.includes(said));

export const mount = (container: HTMLElement, catalog: Catalog | null, text: Dictionary) => {
  const root = createRoot(container);
  root.render(
    <StrictMode>
      <DetectionContext value={false}>
        <App catalog={{ catalog, failed: false }} text={text} />
      </DetectionContext>
    </StrictMode>,
  );
  return root;
};

export const indexed = ({ route }: Page, catalog: Catalog | null): boolean =>
  isIndexed(route, catalog);

export const head = async (
  { route, language }: Page,
  catalog: Catalog | null,
  text: Dictionary,
): Promise<string> => {
  const filmed = route.view === "guide" && route.guide === FILMED_GUIDE;
  const [{ systems }, guides, film] = await Promise.all([
    loadSystemPages(language),
    loadGuidePages(language),
    filmed ? loadFilm(language) : undefined,
  ]);
  return headFor(text, route, catalog, {
    version: RELEASE.version,
    source: SOURCE,
    language,
    systems,
    guides,
    film: film?.text,
  });
};
