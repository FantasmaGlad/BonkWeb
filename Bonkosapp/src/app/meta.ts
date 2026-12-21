import { SITE } from "../data/links";
import { ARCH_LABELS, OS_GROUPS } from "../data/platforms";
import type { Dictionary } from "../i18n/en";
import { figuresOf, summarize } from "../shared/catalog/summary";
import { processorSummary } from "../shared/machine/processor";
import type { Catalog } from "../types/catalog";
import { PATHS, pathOf, type Route } from "./routes";

type IndexedRoute = Exclude<Route, { view: "notFound" }>;

const escapeHtml = (text: string): string =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Facts = { version: string; source: string };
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
        return text.titles.marketplace;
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
        url: `${SITE}/`,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: OS_GROUPS.map((group) => group.name).join(", "),
        softwareVersion: facts.version,
        license: "https://opensource.org/license/mit",
        downloadUrl: `${SITE}${PATHS.download}`,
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
            item: `${SITE}${step.path}`,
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
  const url = `${SITE}${pathOf(route)}`;
  const summary = description(text, route, catalog);
  const json = JSON.stringify(structured(text, route, summary, facts)).replace(/</g, "\\u003c");
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${escapeHtml(summary)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Bonk" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${escapeHtml(summary)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/logo.png" />`,
    `<script type="application/ld+json">${json}</script>`,
  ].join("\n    ");
};
