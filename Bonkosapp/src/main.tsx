import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { firstCatalog } from "./app/firstCatalog";
import { type Route, routeOf } from "./app/routes";
import { FILMED_GUIDE } from "./data/guidePages";
import { loadFilm } from "./features/docs/film/loadFilm";
import { loadCommandTexts } from "./i18n/commandTexts";
import { loadDictionary } from "./i18n/dictionaries";
import { loadGuidePages } from "./i18n/guidePages";
import { type Language, splitPath } from "./i18n/language";
import { loadPrivacy } from "./i18n/privacyPage";
import { loadSystemPages } from "./i18n/systemPages";
import "./styles/tokens.css";
import "./styles/base.css";

const textsOf = (route: Route, language: Language) => {
  switch (route.view) {
    case "system":
      return [loadSystemPages(language)];
    case "guide":
      return [
        loadGuidePages(language),
        ...(route.guide === FILMED_GUIDE ? [loadFilm(language)] : []),
      ];
    case "download":
      return [loadCommandTexts(language)];
    case "privacy":
      return [loadPrivacy(language)];
    default:
      return [];
  }
};

const root = document.getElementById("root");
if (root) {
  const { language, path } = splitPath(location.pathname);
  const route = routeOf(path);
  const [text, catalog] = await Promise.all([
    loadDictionary(language),
    firstCatalog(route, location.search),
    Promise.allSettled<unknown>(textsOf(route, language)),
  ]);
  createRoot(root).render(
    <StrictMode>
      <App text={text} catalog={catalog} />
    </StrictMode>,
  );
}
