import { PROCESSORS, type Processor } from "../data/processors";
import { hasPage, type SystemPageId } from "../data/systemPages";
import { normalizePath } from "../router/address";

export type View = "home" | "marketplace" | "docs" | "download" | "releases";

export type Route =
  | { view: View }
  | { view: "system"; system: SystemPageId }
  | { view: "processor"; processor: Processor }
  | { view: "release"; version: string }
  | { view: "notFound" };

export type TitledRoute = Exclude<Route, { view: "system" }>;

export const PATHS: Record<View, string> = {
  home: "/",
  marketplace: "/images/",
  docs: "/docs/",
  download: "/install/",
  releases: "/releases/",
};

export const NOT_FOUND_ROUTE = { view: "notFound" } as const;

export const COMMANDS_ANCHOR = "commands";

export const systemPath = (system: SystemPageId): string => `${PATHS.marketplace}${system}/`;

export const processorPath = (processor: Processor): string =>
  `${PATHS.download}${processor.slug}/`;

export const releasePath = (version: string): string => `${PATHS.releases}${version}/`;

export const pathOf = (route: Route): string => {
  switch (route.view) {
    case "system":
      return systemPath(route.system);
    case "processor":
      return processorPath(route.processor);
    case "release":
      return releasePath(route.version);
    case "notFound":
      return "/404.html";
    default:
      return PATHS[route.view];
  }
};

const SYSTEM_PATH = /^\/images\/([^/]+)\/$/;
const RELEASE_PATH = /^\/releases\/(\d+\.\d+\.\d+)\/$/;

export const routeOf = (path: string): Route => {
  const normal = normalizePath(path);
  const view = (Object.keys(PATHS) as View[]).find((candidate) => PATHS[candidate] === normal);
  if (view) {
    return { view };
  }
  const system = SYSTEM_PATH.exec(normal)?.[1];
  if (system && hasPage(system)) {
    return { view: "system", system };
  }
  const processor = PROCESSORS.find((candidate) => processorPath(candidate) === normal);
  if (processor) {
    return { view: "processor", processor };
  }
  const version = RELEASE_PATH.exec(normal)?.[1];
  return version ? { view: "release", version } : NOT_FOUND_ROUTE;
};

const SECTIONS = {
  system: "marketplace",
  processor: "download",
  release: "releases",
  notFound: undefined,
} as const;

export const viewOf = (path: string): View | undefined => {
  const { view } = routeOf(path);
  return view in SECTIONS ? SECTIONS[view as keyof typeof SECTIONS] : (view as View);
};
