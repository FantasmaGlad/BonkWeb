import { SITE } from "../data/links";
import { ARCH_LABELS, OS_GROUPS } from "../data/platforms";
import { nameOf } from "../data/systemPages";
import type { Dictionary } from "../i18n/en";
import { entryOf, type Language } from "../i18n/language";
import { figuresOf, summarize, systemOf } from "../shared/catalog/summary";
import { processorSummary } from "../shared/machine/processor";
import type { Catalog } from "../types/catalog";
import type { FilmText } from "../types/film";
import type { GuidePagesText } from "../types/guide";
import type { SystemPagesText } from "../types/systemPage";
import { alternatesFor, previewFor, urlOf } from "./preview";
import { type LoadedRoute, PATHS, pathOf, type Route, type TitledRoute } from "./routes";

type IndexedRoute = Exclude<Route, { view: "notFound" }>;

const escapeHtml = (text: string): string =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Facts = {
  version: string;
  source: string;
  language: Language;
  systems: SystemPagesText["systems"];
  guides: GuidePagesText;
  film?: FilmText | undefined;
};
type Step = { name: string; path: string };

export const titleOf = (text: Dictionary, route: TitledRoute): string => {
  switch (route.view) {
    case "processor":
      return text.titles.processor(text.processors.names[route.processor.arch]);
    case "release":
      return text.titles.release(route.version);
    default:
      return text.titles[route.view];
  }
};

const loadedTextOf = (route: LoadedRoute, { systems, guides }: Facts) =>
  route.view === "system" ? systems[route.system] : guides[route.guide];

const description = (
  text: Dictionary,
  route: IndexedRoute,
  catalog: Catalog | null,
  facts: Facts,
): string => {
  switch (route.view) {
    case "system":
    case "guide":
      return loadedTextOf(route, facts).description;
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
    case "system":
      return [
        { name: text.nav.systems, path: PATHS.marketplace },
        { name: nameOf(route.system), path: page },
      ];
    case "docs":
      return [{ name: text.nav.docs, path: page }];
    case "guide":
      return [
        { name: text.nav.docs, path: PATHS.docs },
        { name: text.docs.pages.items[route.guide].title, path: page },
      ];
    case "download":
      return [install];
    case "processor":
      return [install, { name: ARCH_LABELS[route.processor.arch], path: page }];
    case "releases":
      return [releases];
    case "privacy":
      return [{ name: text.footer.privacy, path: page }];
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

const filmData = ({ film, label, description }: FilmText): object => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: label,
  description: description.replaceAll("`", ""),
  thumbnailUrl: `${SITE}${film.poster}`,
  contentUrl: `${SITE}${film.video}`,
  uploadDate: film.published,
  duration: `PT${Math.round(film.seconds)}S`,
  inLanguage: film.language,
});

const script = (data: object): string =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

const filmTags = (text: FilmText): readonly string[] => [
  `<link rel="preload" as="image" href="${text.film.poster}" fetchpriority="high" />`,
  script(filmData(text)),
];

export const isIndexed = (route: Route, catalog: Catalog | null): boolean =>
  route.view !== "notFound" &&
  (route.view !== "system" ||
    !catalog ||
    Boolean(
      systemOf(catalog, route.system)?.images.some(({ version, sha256 }) => version && sha256),
    ));

const NOT_INDEXED = `<meta name="robots" content="noindex" />`;

export const headFor = (
  text: Dictionary,
  route: Route,
  catalog: Catalog | null,
  facts: Facts,
): string => {
  const title = escapeHtml(
    route.view === "system" || route.view === "guide"
      ? loadedTextOf(route, facts).title
      : titleOf(text, route),
  );
  if (route.view === "notFound") {
    return `<title>${title}</title>\n    ${NOT_INDEXED}`;
  }
  const url = urlOf(pathOf(route), facts.language);
  const plain = description(text, route, catalog, facts);
  const summary = escapeHtml(plain);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${summary}" />`,
    ...(isIndexed(route, catalog) ? [] : [NOT_INDEXED]),
    `<link rel="canonical" href="${url}" />`,
    ...alternatesFor(pathOf(route)),
    ...previewFor({ view: route.view, title, summary, url, language: facts.language }),
    script(structured(text, route, plain, facts)),
    ...(facts.film ? filmTags(facts.film) : []),
  ].join("\n    ");
};
