import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { sizeLabel } from "../../../shared/catalog/format";
import { supported } from "../../../shared/catalog/images";
import { CopyButton } from "../../../shared/components/CopyButton";
import { InlineText } from "../../../shared/components/InlineText";
import type { CatalogImage } from "../../../types/catalog";
import type { SystemSummary } from "../../../types/system";
import { useVersionLabel } from "../hooks/useVersionLabel";
import { editionLabel } from "../lib/selection";
import { byVersion, fileOf } from "../lib/versions";
import { HashLookup } from "./HashLookup";
import { HashValue } from "./HashValue";
import styles from "./ImageHashes.module.css";
import { StaleNote } from "./StaleNote";

export const HASHES_ANCHOR = "sha256";

export function ImageHashes({ system }: { system: SystemSummary | undefined }) {
  const text = useText().market.images;
  return (
    <section
      id={HASHES_ANCHOR}
      className={styles.hashes}
      aria-labelledby={system ? "hashes-title" : undefined}
    >
      {system ? (
        <>
          <h2 id="hashes-title">{text.title}</h2>
          <p className="scripted">
            <InlineText text={text.check} />
          </p>
        </>
      ) : null}
      <HashLookup />
      {system ? <Lists system={system} /> : null}
    </section>
  );
}

function Lists({ system }: { system: SystemSummary }) {
  const text = useText().market.images;
  const { family, images } = system;
  const older = images.filter((image) => !supported(image));
  return (
    <>
      <label className={styles.switch}>
        <input type="checkbox" className={styles.whole} />
        {text.whole}
      </label>
      <Versions images={images.filter(supported)} familyName={family.name} />
      {older.length ? (
        <details>
          <summary>{text.older}</summary>
          <Versions images={older} familyName={family.name} />
        </details>
      ) : null}
    </>
  );
}

function Versions({ images, familyName }: { images: readonly CatalogImage[]; familyName: string }) {
  const versionLabel = useVersionLabel();
  return byVersion(images).map((group) => (
    <div key={group[0].version} className={styles.version}>
      <h3>{versionLabel(group[0])}</h3>
      <ul>
        {group.map((image) => (
          <ImageRow key={image.id} image={image} familyName={familyName} />
        ))}
      </ul>
    </div>
  ));
}

function ImageRow({ image, familyName }: { image: CatalogImage; familyName: string }) {
  const text = useText().market;
  const language = useLanguage();
  const { id, arch, sha256, size_bytes } = image;
  const facts = [arch, size_bytes ? sizeLabel(size_bytes, language) : undefined];
  return (
    <li>
      <p className={styles.title}>
        <strong>{editionLabel(image, familyName, text.standard)}</strong>
        <span className="muted">{facts.filter(Boolean).join(" · ")}</span>
      </p>
      <p className={styles.file}>
        <FileLink image={image} />
      </p>
      {sha256 ? (
        <>
          <HashValue sha256={sha256} />
          <CopyButton value={sha256} label={text.images.copy(id)} failed={text.images.copyFailed} />
        </>
      ) : (
        <p className={`note ${styles.none}`}>{text.images.noHash}</p>
      )}
      <StaleNote image={image} />
    </li>
  );
}

function FileLink({ image }: { image: CatalogImage }) {
  const text = useText().market;
  const { url } = image;
  if (!url) {
    return <a href={image.official_page ?? image.homepage}>{text.publisherPage}</a>;
  }
  const file = fileOf(url);
  return <a href={url}>{file ? <bdi dir="ltr">{file}</bdi> : text.downloadImage}</a>;
}
