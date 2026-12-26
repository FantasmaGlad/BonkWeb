import { useState } from "react";
import { PATHS } from "../../app/routes";
import { PRIVACY_DATE } from "../../data/privacy";
import { useLanguage, useText } from "../../i18n/I18nProvider";
import { loadPrivacy } from "../../i18n/privacyPage";
import { dateLabel } from "../../shared/catalog/format";
import { Breadcrumb } from "../../shared/components/Breadcrumb";
import { LoadBoundary } from "../../shared/components/LoadBoundary";
import { useLoaded } from "../../shared/hooks/useLoaded";
import type { PrivacyText } from "../../types/privacy";
import { GuideParts } from "../docs/components/GuideParts";
import styles from "../docs/Docs.module.css";

type Loading = PrivacyText | Promise<PrivacyText>;

export function Privacy() {
  const language = useLanguage();
  const [text] = useState<Loading>(() => loadPrivacy(language));
  const { footer, titles } = useText();
  return (
    <article className={styles.page}>
      <Breadcrumb trail={[{ label: "Bonk", to: PATHS.home }, { label: footer.privacy }]} />
      <h1>{footer.privacy}</h1>
      <LoadBoundary title={titles.privacy}>
        <Policy text={text} />
      </LoadBoundary>
    </article>
  );
}

function Policy({ text }: { text: Loading }) {
  const { intro, version, parts } = useLoaded(text);
  return (
    <>
      <p className="lead">{intro}</p>
      <p className="muted">
        <time dateTime={PRIVACY_DATE}>{version(dateLabel(PRIVACY_DATE, useLanguage()))}</time>
      </p>
      <GuideParts parts={parts} />
    </>
  );
}
