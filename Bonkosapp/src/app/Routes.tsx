import { type ReactNode, useEffect } from "react";
import { Docs } from "../features/docs/Docs";
import { Download } from "../features/download/Download";
import { Home } from "../features/home/Home";
import { Marketplace } from "../features/marketplace/Marketplace";
import { useText } from "../i18n/I18nProvider";
import { useLocation } from "../router/Router";
import { type View, viewOf } from "./routes";

const VIEWS: Record<View, () => ReactNode> = {
  home: () => <Home />,
  marketplace: () => <Marketplace />,
  docs: () => <Docs />,
  download: () => <Download />,
};

export function Routes() {
  const { path } = useLocation();
  const text = useText();
  const view = viewOf(path);

  useEffect(() => {
    document.title = text.titles[view];
  }, [text, view]);

  return VIEWS[view]();
}
