import type { CatalogState } from "../data/catalogService";
import type { Dictionary } from "../i18n/en";
import { I18nProvider } from "../i18n/I18nProvider";
import { RouterProvider } from "../router/Router";
import { CatalogProvider } from "../shared/hooks/useCatalog";
import { Layout } from "./Layout";
import { Routes } from "./Routes";

export function App({ text, catalog }: { text: Dictionary; catalog?: CatalogState | undefined }) {
  return (
    <RouterProvider>
      <I18nProvider text={text}>
        <CatalogProvider given={catalog}>
          <Layout>
            <Routes />
          </Layout>
        </CatalogProvider>
      </I18nProvider>
    </RouterProvider>
  );
}
