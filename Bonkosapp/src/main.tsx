import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { routeOf } from "./app/routes";
import { loadDictionary } from "./i18n/dictionaries";
import { splitPath } from "./i18n/language";
import { loadSystemPages } from "./i18n/systemPages";
import "./styles/tokens.css";
import "./styles/base.css";

const root = document.getElementById("root");
if (root) {
  const { language, path } = splitPath(location.pathname);
  const [text] = await Promise.all([
    loadDictionary(language),
    Promise.allSettled(routeOf(path).view === "system" ? [loadSystemPages(language)] : []),
  ]);
  createRoot(root).render(
    <StrictMode>
      <App text={text} />
    </StrictMode>,
  );
}
