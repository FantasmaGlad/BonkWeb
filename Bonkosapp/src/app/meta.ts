import { ARCH_LABELS, OS_GROUPS } from "../data/platforms";
import type { Dictionary } from "../i18n/en";
import { entryOf, type Language } from "../i18n/language";
import { figuresOf, summarize } from "../shared/catalog/summary";
import { processorSummary } from "../shared/machine/processor";
import type { Catalog } from "../types/catalog";
import { alternatesFor, previewFor, urlOf } from "./preview";
import { PATHS, pathOf, type Route } from "./routes";

type IndexedRoute = Exclude<Route, { view: "notFound" }>;

const escapeHtml = (text: string): string =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Facts = { version: string; source: string; language: Language };
type Step = { name: string; path: string };

export const titleOf = (text: Dictionary, route: Route): string => {
  switch (route.view) {
    case "processor":
      return text.titles.processor(text.processors.names[route.processor.arch]);
    case "release":
      return text.titles.release(route.version);
    default:
      return text.titles[route.view];
  }
};

const description = (text: Dictionary, route: IndexedRoute, catalog: Catalog | null): string => {
  switch (route.view) {
    case "processor":
      return processorSummary(text, route.processor);
    case "release":
      return text.descriptions.release(route.version);
    case "marketplace": {
      if (!catalog) {
        return text.market.intro;
      }
      const { systems, images } = figuresOf(summarize(catalog));
      return text.descriptions.marketplace(systems, images);
    }
    default:
      return text.descriptions[route.view];
  }
};

const trail = (text: Dictionary, route: IndexedRoute): Step[] => {
  const install = { name: `${text.nav.download}${text.nav.downloadMore}`, path: PATHS.download };
  const releases = { name: text.nav.releases, path: PATHS.releases };
  const page = pathOf(route);
  switch (route.view) {
    case "home":
      return [];
    case "marketplace":
      return [{ name: text.nav.systems, path: page }];
    case "docs":
      return [{ name: text.nav.docs, path: page }];
    case "download":
      return [install];
    case "processor":
      return [install, { name: ARCH_LABELS[route.processor.arch], path: page }];
    case "releases":
      return [releases];
    case "release":
      return [releases, { name: `Bonk ${route.version}`, path: page }];
  }
};

const structured = (
  text: Dictionary,
  route: IndexedRoute,
  summary: string,
  facts: Facts,
): object =>
  route.view === "home"
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "Bonk",
        description: summary,
        url: urlOf(PATHS.home, facts.language),
        inLanguage: entryOf(facts.language).tag,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: OS_GROUPS.map((group) => group.name).join(", "),
        softwareVersion: facts.version,
        license: "https://opensource.org/license/mit",
        downloadUrl: urlOf(PATHS.download, facts.language),
        sameAs: facts.source,
      }
    : {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Bonk", path: PATHS.home }, ...trail(text, route)].map(
          (step, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: step.name,
            item: urlOf(step.path, facts.language),
          }),
        ),
      };

export const headFor = (
  text: Dictionary,
  route: Route,
  catalog: Catalog | null,
  facts: Facts,
): string => {
  const title = escapeHtml(titleOf(text, route));
  if (route.view === "notFound") {
    return `<title>${title}</title>\n    <meta name="robots" content="noindex" />`;
  }
  const url = urlOf(pathOf(route), facts.language);
  const plain = description(text, route, catalog);
  const summary = escapeHtml(plain);
  const json = JSON.stringify(structured(text, route, plain, facts)).replace(/</g, "\\u003c");
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${summary}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternatesFor(pathOf(route)),
    ...previewFor({ view: route.view, title, summary, url, language: facts.language }),
    `<script type="application/ld+json">${json}</script>`,
  ].join("\n    ");
};
