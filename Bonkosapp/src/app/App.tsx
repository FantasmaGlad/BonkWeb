import { I18nProvider } from "../i18n/I18nProvider";
import { RouterProvider } from "../router/Router";
import { CatalogProvider } from "../shared/hooks/useCatalog";
import type { Catalog } from "../types/catalog";
import { Layout } from "./Layout";
import { Routes } from "./Routes";

export function App({ catalog }: { catalog?: Catalog | null }) {
  return (
    <RouterProvider>
      <I18nProvider>
        <CatalogProvider given={catalog}>
          <Layout>
            <Routes />
          </Layout>
        </CatalogProvider>
      </I18nProvider>
    </RouterProvider>
  );
}
