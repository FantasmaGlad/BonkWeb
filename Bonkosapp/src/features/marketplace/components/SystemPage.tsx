import { type ReactNode, useEffect } from "react";
import { PATHS } from "../../../app/routes";
import { taxonomyOf, termLabel } from "../../../data/categories";
import { LOCAL_LOGOS, localLogo, logoOf } from "../../../data/logos";
import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { useSearchParams } from "../../../router/Router";
import { ramLabel } from "../../../shared/catalog/format";
import { Breadcrumb } from "../../../shared/components/Breadcrumb";
import { Logo } from "../../../shared/components/Logo";
import { useCatalog } from "../../../shared/hooks/useCatalog";
import { useOsDetection } from "../../../shared/hooks/useOsDetection";
import type { SystemSummary } from "../../../types/system";
import { useImageSelection } from "../hooks/useImageSelection";
import { filterFromParams, filterSystems, PARAMS, paramsOfFilter } from "../lib/filter";
import { editionKey } from "../lib/selection";
import { firstVariant, variantsOf } from "../lib/variants";
import { HashLookup } from "./HashLookup";
import { ImageActions } from "./ImageActions";
import styles from "./SystemPage.module.css";
import { VariantList } from "./VariantList";
import { VersionPicker } from "./VersionPicker";

type Named = { id: string; name: string; system: SystemSummary | undefined };

export function SystemPage({
  hashes,
  children,
  ...named
}: Named & { hashes?: ReactNode; children?: ReactNode }) {
  const { nav } = useText();
  const [params] = useSearchParams();
  const { name, system } = named;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <article className={styles.page}>
      <Breadcrumb
        trail={[
          { label: "Bonk", to: PATHS.home },
          {
            label: nav.systems,
            to: PATHS.marketplace,
            params: paramsOfFilter(filterFromParams(params)),
          },
          { label: name },
        ]}
      />
      <SystemHead {...named} />
      {hashes}
      <HashLookup />
      {system ? <SystemColumns system={system} /> : null}
      {children}
    </article>
  );
}

function SystemColumns({ system }: { system: SystemSummary }) {
  const text = useText().market;
  const [params, setParams] = useSearchParams();
  const machine = useOsDetection();
  const { family, images } = system;
  const filter = filterFromParams(params);
  const arch = filter.arch || machine.arch;
  const searched = filterSystems([system], filter)[0]?.images ?? images;
  const start = params.get(PARAMS.image) || firstVariant(family, searched, arch)?.id || "";
  const selection = useImageSelection(images, start, arch, (image) =>
    setParams({ [PARAMS.image]: image }, { replace: true }),
  );
  if (!selection) {
    return null;
  }
  return (
    <div className={styles.columns}>
      <section aria-labelledby="variants-title">
        <h2 id="variants-title">{text.variants}</h2>
        <VariantList
          variants={variantsOf(family, images, selection.selected)}
          selected={editionKey(selection.selected)}
          familyName={family.name}
          onChoose={selection.setEdition}
        />
      </section>
      <section aria-labelledby="chosen-title">
        <h2 id="chosen-title">{text.chosen}</h2>
        <VersionPicker selection={selection} />
        <ImageActions image={selection.selected} />
      </section>
    </div>
  );
}

function SystemHead({ id, name, system }: Named) {
  const descriptions = useText().market.systems;
  const logo = system ? logoOf(system.family) : LOCAL_LOGOS.has(id) ? localLogo(id) : undefined;
  return (
    <header className={styles.head}>
      {logo ? <Logo src={logo} size={56} eager /> : null}
      <div>
        <h1>{name}</h1>
        {descriptions[id] ? <p>{descriptions[id]}</p> : null}
        {system ? <Facts system={system} /> : null}
      </div>
    </header>
  );
}

function Facts({ system }: { system: SystemSummary }) {
  const text = useText().market;
  const language = useLanguage();
  const { family, memory } = system;
  const { catalog } = useCatalog();
  const known = taxonomyOf(catalog).uses;
  const uses = (family.uses ?? []).flatMap((use) =>
    known.some((term) => term.id === use) ? [termLabel(known, use, language)] : [],
  );
  return (
    <>
      {family.not_affiliated_with ? (
        <p className={styles.meta}>{text.notAffiliated(family.not_affiliated_with)}</p>
      ) : null}
      <p className={styles.meta}>
        {uses.length ? `${uses.join(" · ")} · ` : null}
        <a href={system.latest.homepage}>{text.site}</a>
        {memory ? (
          <>
            {" · "}
            {text.ramSource} <a href={memory.source}>{ramLabel(memory.value, language)}</a>
          </>
        ) : null}
      </p>
    </>
  );
}
