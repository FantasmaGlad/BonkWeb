import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { llmsText, pageAnchors } from "./app/llms";
import { headFor } from "./app/meta";
import { PATHS, pathOf, type Route, type View } from "./app/routes";
import { COMMANDS } from "./data/commands";
import { HISTORY } from "./data/history";
import { SOURCE } from "./data/links";
import { PROCESSORS } from "./data/processors";
import { RELEASE } from "./data/releases";
import { en } from "./i18n/en";
import type { Catalog } from "./types/catalog";

/** Pages written as HTML at build time, in English: the language of an address without `lang`. */
const ROUTES: readonly Route[] = [
  ...(Object.keys(PATHS) as View[]).map((view) => ({ view })),
  ...PROCESSORS.map((processor) => ({ view: "processor" as const, processor })),
  ...HISTORY.map(({ version }) => ({ view: "release" as const, version })),
];

export const PAGES = ROUTES.map((route) => ({ route, path: pathOf(route) }));

export const mount = (container: HTMLElement) => {
  const root = createRoot(container);
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  return root;
};

export const head = (route: Route, catalog: Catalog | null): string =>
  headFor(en, route, catalog, { version: RELEASE.version, source: SOURCE });

export const llms = (catalog: Catalog | null, commandPage: string): string =>
  llmsText({
    text: en,
    catalog,
    release: RELEASE,
    history: HISTORY,
    commands: COMMANDS,
    anchors: pageAnchors(commandPage),
  });
