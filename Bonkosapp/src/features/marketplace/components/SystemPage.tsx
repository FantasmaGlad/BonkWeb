import { type ReactNode, useRef } from "react";
import { PATHS } from "../../../app/routes";
import { taxonomyOf, termLabel } from "../../../data/categories";
import { LOCAL_LOGOS, localLogo, logoOf } from "../../../data/logos";
import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { useSearchParams } from "../../../router/Router";
import { ramLabel, sizeLabel } from "../../../shared/catalog/format";
import { Breadcrumb } from "../../../shared/components/Breadcrumb";
import { Logo } from "../../../shared/components/Logo";
import { useCatalog } from "../../../shared/hooks/useCatalog";
import { useOsDetection } from "../../../shared/hooks/useOsDetection";
import type { CatalogImage } from "../../../types/catalog";
import type { SystemSummary } from "../../../types/system";
import { useImageSelection } from "../hooks/useImageSelection";
import { filterFromParams, filterSystems, PARAMS, paramsOfFilter } from "../lib/filter";
import { editionKey, editionLabel } from "../lib/selection";
import { firstVariant, variantsOf } from "../lib/variants";
import { ImageActions } from "./ImageActions";
import { HASHES_ANCHOR, ImageHashes } from "./ImageHashes";
import styles from "./SystemPage.module.css";
import { VariantList } from "./VariantList";
import { VersionPicker } from "./VersionPicker";

type Named = { id: string; name: string; system: SystemSummary | undefined };

const STACKED = "(max-width: 860px)";

export function SystemPage({
  unread,
  children,
  ...named
}: Named & { unread?: ReactNode; children?: ReactNode }) {
  const { nav } = useText();
  const [params] = useSearchParams();
  const { name, system } = named;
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
      {system ? <SystemColumns system={system} /> : unread}
      {children}
      <ImageHashes system={system} />
    </article>
  );
}

function SystemColumns({ system }: { system: SystemSummary }) {
  const text = useText().market;
  const [params, setParams] = useSearchParams();
  const machine = useOsDetection();
  const title = useRef<HTMLHeadingElement>(null);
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
  const choose = (edition: string) => {
    selection.setEdition(edition);
    if (globalThis.matchMedia?.(STACKED).matches) {
      title.current?.focus({ preventScroll: true });
      title.current?.scrollIntoView?.({ behavior: "instant" });
    }
  };
  return (
    <div className={styles.columns}>
      <section aria-labelledby="chosen-title">
        <h2 id="chosen-title" ref={title} tabIndex={-1}>
          {text.chosen}
        </h2>
        <ImageName image={selection.selected} familyName={family.name} />
        <VersionPicker selection={selection} />
        <ImageActions image={selection.selected} />
      </section>
      <section className="scripted" aria-labelledby="variants-title">
        <h2 id="variants-title">{text.variants}</h2>
        <VariantList
          variants={variantsOf(family, images, selection.selected)}
          selected={editionKey(selection.selected)}
          familyName={family.name}
          onChoose={choose}
        />
      </section>
    </div>
  );
}

function ImageName({ image, familyName }: { image: CatalogImage; familyName: string }) {
  const text = useText().market;
  const language = useLanguage();
  const edition = editionLabel(image, familyName, text.standard);
  const size = image.size_bytes ? sizeLabel(image.size_bytes, language) : undefined;
  return (
    <p className={styles.name}>
      <bdi>{[`${edition} ${image.version}`, image.arch, size].filter(Boolean).join(" · ")}</bdi>
    </p>
  );
}

function SystemHead({ id, name, system }: Named) {
  const { systems: descriptions, images } = useText().market;
  const logo = system ? logoOf(system.family) : LOCAL_LOGOS.has(id) ? localLogo(id) : undefined;
  return (
    <header className={styles.head}>
      {logo ? <Logo src={logo} size={56} eager /> : null}
      <div>
        <h1>{name}</h1>
        {descriptions[id] ? <p>{descriptions[id]}</p> : null}
        {system ? (
          <>
            <Facts system={system} />
            <p className={styles.meta}>
              <a href={`#${HASHES_ANCHOR}`}>{images.jump(system.images.length)}</a>
            </p>
          </>
        ) : null}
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
