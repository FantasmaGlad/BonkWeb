import { lazy, type ReactNode, Suspense, useEffect, useMemo } from "react";
import { Docs } from "../features/docs/Docs";
import { Download } from "../features/download/Download";
import { ProcessorPage } from "../features/download/ProcessorPage";
import { Home } from "../features/home/Home";
import { Marketplace } from "../features/marketplace/Marketplace";
import { useText } from "../i18n/I18nProvider";
import { useLocation } from "../router/Router";
import { titleOf } from "./meta";
import { type Route, routeOf } from "./routes";

// The files of every release load with the pages that list them, not with the first page.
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
    case "docs":
      return <Docs />;
    case "download":
      return <Download />;
    case "processor":
      return <ProcessorPage processor={route.processor} />;
    case "releases":
      return <Releases />;
    case "release":
      return <ReleasePage version={route.version} />;
  }
};

export function Routes() {
  const { path } = useLocation();
  const text = useText();
  const route = useMemo(() => routeOf(path), [path]);

  useEffect(() => {
    document.title = titleOf(text, route);
  }, [text, route]);

  return <Suspense fallback={null}>{page(route)}</Suspense>;
}
