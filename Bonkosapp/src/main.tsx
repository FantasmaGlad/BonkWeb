import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { type Route, routeOf } from "./app/routes";
import { loadCommandTexts } from "./i18n/commandTexts";
import { loadDictionary } from "./i18n/dictionaries";
import { loadGuidePages } from "./i18n/guidePages";
import { type Language, splitPath } from "./i18n/language";
import { loadPrivacy } from "./i18n/privacyPage";
import { loadSystemPages } from "./i18n/systemPages";
import "./styles/tokens.css";
import "./styles/base.css";

const textsOf = ({ view }: Route, language: Language) => {
  switch (view) {
    case "system":
      return [loadSystemPages(language)];
    case "guide":
      return [loadGuidePages(language)];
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
  const [text] = await Promise.all([
    loadDictionary(language),
    Promise.allSettled<unknown>(textsOf(routeOf(path), language)),
  ]);
  createRoot(root).render(
    <StrictMode>
      <App text={text} />
    </StrictMode>,
  );
}
