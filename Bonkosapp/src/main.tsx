import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { type Route, routeOf } from "./app/routes";
import { loadDictionary } from "./i18n/dictionaries";
import { loadGuidePages } from "./i18n/guidePages";
import { type Language, splitPath } from "./i18n/language";
import { loadSystemPages } from "./i18n/systemPages";
import "./styles/tokens.css";
import "./styles/base.css";

const textsOf = ({ view }: Route, language: Language) =>
  view === "system"
    ? [loadSystemPages(language)]
    : view === "guide"
      ? [loadGuidePages(language)]
      : [];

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
