import { type ReactNode, use, useMemo } from "react";
import { useDocumentTitle } from "../../app/usePageTitle";
import { nameOf, type SystemPageId } from "../../data/systemPages";
import { useLanguage, useText } from "../../i18n/I18nProvider";
import { loadSystemPages } from "../../i18n/systemPages";
import { systemOf } from "../../shared/catalog/summary";
import { useCatalog } from "../../shared/hooks/useCatalog";
import type { SystemSummary } from "../../types/system";
import type { SystemPageLabels } from "../../types/systemPage";
import { ImageHashes } from "./components/ImageHashes";
import { SystemPage } from "./components/SystemPage";
import { SystemTexts } from "./components/SystemTexts";
import styles from "./SystemView.module.css";

export function SystemView({ system: id }: { system: SystemPageId }) {
  const { labels, systems } = use(loadSystemPages(useLanguage()));
  const { catalog } = useCatalog();
  const system = useMemo(() => (catalog ? systemOf(catalog, id) : undefined), [catalog, id]);
  useDocumentTitle(systems[id].title);
  return (
    <SystemPage
      id={id}
      name={nameOf(id)}
      system={system}
      hashes={<Hashes system={system} labels={labels} />}
    >
      <SystemTexts text={systems[id]} labels={labels} />
    </SystemPage>
  );
}

function Hashes({
  system,
  labels,
}: {
  system: SystemSummary | undefined;
  labels: SystemPageLabels;
}): ReactNode {
  const text = useText();
  const { catalog, failed } = useCatalog();
  if (system) {
    return <ImageHashes system={system} labels={labels} />;
  }
  if (!catalog && !failed) {
    return <div className={styles.loading} aria-hidden="true" />;
  }
  return (
    <p role="alert" className="notice">
      {failed ? text.common.catalogFailed : text.market.unknownSystem}
    </p>
  );
}
