import { useState } from "react";
import { PATHS } from "../../app/routes";
import { useDocumentTitle } from "../../app/usePageTitle";
import type { GuidePageId } from "../../data/guidePages";
import { loadGuidePages } from "../../i18n/guidePages";
import { useLanguage, useText } from "../../i18n/I18nProvider";
import { Breadcrumb } from "../../shared/components/Breadcrumb";
import { LoadBoundary } from "../../shared/components/LoadBoundary";
import { useLoaded } from "../../shared/hooks/useLoaded";
import type { GuidePagesText } from "../../types/guide";
import { GuideFilm } from "./components/GuideFilm";
import { GuideParts } from "./components/GuideParts";
import styles from "./Docs.module.css";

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
  const { title, intro, video, parts } = useLoaded(texts)[guide];
  useDocumentTitle(title);
  return (
    <>
      <p className="lead">{intro}</p>
      {video ? <GuideFilm video={video} /> : null}
      <GuideParts parts={parts} />
    </>
  );
}
