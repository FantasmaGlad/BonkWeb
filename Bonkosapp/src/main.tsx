import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { loadDictionary } from "./i18n/dictionaries";
import { splitPath } from "./i18n/language";
import "./styles/tokens.css";
import "./styles/base.css";

const root = document.getElementById("root");
if (root) {
  const text = await loadDictionary(splitPath(location.pathname).language);
  createRoot(root).render(
    <StrictMode>
      <App text={text} />
    </StrictMode>,
  );
}
