import { lazy, type ReactNode, useMemo } from "react";
import { Docs } from "../features/docs/Docs";
import { GuidePage } from "../features/docs/GuidePage";
import { Download } from "../features/download/Download";
import { ProcessorPage } from "../features/download/ProcessorPage";
import { Home } from "../features/home/Home";
import { Marketplace } from "../features/marketplace/Marketplace";
import { SystemView } from "../features/marketplace/SystemView";
import { NotFound } from "../features/not-found/NotFound";
import { Privacy } from "../features/privacy/Privacy";
import { useText } from "../i18n/I18nProvider";
import { useLocation } from "../router/Router";
import { LoadBoundary } from "../shared/components/LoadBoundary";
import { titleOf } from "./meta";
import { type Route, routeOf } from "./routes";
import { usePageTitle } from "./usePageTitle";

const Releases = lazy(() =>
  import("../features/releases/Releases").then((module) => ({ default: module.Releases })),
);
const ReleasePage = lazy(() =>
  import("../features/releases/ReleasePage").then((module) => ({ default: module.ReleasePage })),
);

const page = (route: Route): ReactNode => {
  switch (route.view) {
    case "home":
      return <Home />;
    case "marketplace":
      return <Marketplace />;
    case "system":
      return <SystemView key={route.system} system={route.system} />;
    case "docs":
      return <Docs />;
    case "guide":
      return <GuidePage key={route.guide} guide={route.guide} />;
    case "download":
      return <Download />;
    case "processor":
      return <ProcessorPage processor={route.processor} />;
    case "releases":
      return <Releases />;
    case "release":
      return <ReleasePage version={route.version} />;
    case "privacy":
      return <Privacy />;
    case "notFound":
      return <NotFound />;
  }
};

export function Routes() {
  const text = useText();
  const { path } = useLocation();
  const route = useMemo(() => routeOf(path), [path]);

  usePageTitle(
    route.view === "release" || route.view === "system" || route.view === "guide"
      ? undefined
      : route,
  );

  return route.view === "releases" || route.view === "release" ? (
    <LoadBoundary key={route.view} title={titleOf(text, route)}>
      {page(route)}
    </LoadBoundary>
  ) : (
    page(route)
  );
}
