import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { llmsText, pageAnchors } from "./app/llms";
import { headFor } from "./app/meta";
import { NOT_FOUND_ROUTE, PATHS, pathOf, type Route, type View } from "./app/routes";
import { COMMANDS } from "./data/commands";
import { HISTORY } from "./data/history";
import { SOURCE } from "./data/links";
import { PROCESSORS } from "./data/processors";
import { RELEASE } from "./data/releases";
import { en } from "./i18n/en";
import { DetectionContext } from "./shared/hooks/useOsDetection";
import type { Catalog } from "./types/catalog";

export { loadCatalog } from "./data/catalogService";

const ROUTES: readonly Route[] = [
  ...(Object.keys(PATHS) as View[]).map((view) => ({ view })),
  ...PROCESSORS.map((processor) => ({ view: "processor" as const, processor })),
  ...HISTORY.map(({ version }) => ({ view: "release" as const, version })),
];

export const PAGES = ROUTES.map((route) => ({ route, path: pathOf(route) }));

export const NOT_FOUND = { route: NOT_FOUND_ROUTE, path: pathOf(NOT_FOUND_ROUTE) };

const VISITOR_TEXTS: readonly string[] = [
  en.common.catalogFailed,
  en.home.detected,
  en.home.unknown,
  en.home.otherDevice,
  `(${en.processors.detected})`,
];

export const visitorTexts = (html: string): string[] =>
  VISITOR_TEXTS.filter((text) => html.includes(text));

export const mount = (container: HTMLElement, catalog: Catalog | null) => {
  const root = createRoot(container);
  root.render(
    <StrictMode>
      <DetectionContext value={false}>
        <App catalog={catalog} />
      </DetectionContext>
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
