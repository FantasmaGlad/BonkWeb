import { useState } from "react";
import { PATHS } from "../../app/routes";
import { useDocumentTitle } from "../../app/usePageTitle";
import { FILMED_GUIDE, type GuidePageId } from "../../data/guidePages";
import { loadGuidePages } from "../../i18n/guidePages";
import { useLanguage, useText } from "../../i18n/I18nProvider";
import { Breadcrumb } from "../../shared/components/Breadcrumb";
import { LoadBoundary } from "../../shared/components/LoadBoundary";
import { useLoaded } from "../../shared/hooks/useLoaded";
import type { GuidePagesText } from "../../types/guide";
import { GuideParts } from "./components/GuideParts";
import styles from "./Docs.module.css";
import { GuideFilm } from "./film/GuideFilm";

type Loading = GuidePagesText | Promise<GuidePagesText>;

export function GuidePage({ guide }: { guide: GuidePageId }) {
  const language = useLanguage();
  const [texts] = useState<Loading>(() => loadGuidePages(language));
  const { nav, docs } = useText();
  const { title } = docs.pages.items[guide];
  return (
    <article className={styles.page}>
      <Breadcrumb
        trail={[
          { label: "Bonk", to: PATHS.home },
          { label: nav.docs, to: PATHS.docs },
          { label: title },
        ]}
      />
      <h1>{title}</h1>
      <LoadBoundary title={`${title} | Bonk`}>
        <GuideText guide={guide} texts={texts} />
      </LoadBoundary>
    </article>
  );
}

function GuideText({ guide, texts }: { guide: GuidePageId; texts: Loading }) {
  const { title, intro, parts } = useLoaded(texts)[guide];
  const filmed = guide === FILMED_GUIDE;
  useDocumentTitle(title);
  return (
    <>
      <p className="lead">{intro}</p>
      {filmed ? (
        <LoadBoundary title={title}>
          <GuideFilm />
        </LoadBoundary>
      ) : null}
      <GuideParts parts={parts} filmed={filmed} />
    </>
  );
}
