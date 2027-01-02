import { type ReactNode, useMemo, useState } from "react";
import { nameOf, type SystemPageId } from "../../data/systemPages";
import { useLanguage, useText } from "../../i18n/I18nProvider";
import { loadSystemPages } from "../../i18n/systemPages";
import { systemOf } from "../../shared/catalog/summary";
import { LoadBoundary } from "../../shared/components/LoadBoundary";
import { useCatalog } from "../../shared/hooks/useCatalog";
import { SystemPage } from "./components/SystemPage";
import { SystemTexts } from "./components/SystemTexts";
import styles from "./SystemView.module.css";

export function SystemView({ system: id }: { system: SystemPageId }) {
  const language = useLanguage();
  const [texts] = useState(() => loadSystemPages(language));
  const { catalog } = useCatalog();
  const system = useMemo(() => (catalog ? systemOf(catalog, id) : undefined), [catalog, id]);
  const name = nameOf(id);
  return (
    <SystemPage id={id} name={name} system={system} unread={<Unread />}>
      <LoadBoundary title={`${name} | Bonk`}>
        <SystemTexts id={id} texts={texts} />
      </LoadBoundary>
    </SystemPage>
  );
}

function Unread(): ReactNode {
  const text = useText();
  const { catalog, failed } = useCatalog();
  if (!catalog && !failed) {
    return <div className={styles.loading} aria-hidden="true" />;
  }
  return (
    <p role="alert" className="notice">
      {failed ? text.common.catalogFailed : text.market.unknownSystem}
    </p>
  );
}
