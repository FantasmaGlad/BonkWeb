import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { sizeLabel } from "../../../shared/catalog/format";
import { supported } from "../../../shared/catalog/images";
import { CopyButton } from "../../../shared/components/CopyButton";
import type { CatalogImage } from "../../../types/catalog";
import type { SystemSummary } from "../../../types/system";
import { useVersionLabel } from "../hooks/useVersionLabel";
import { editionLabel } from "../lib/selection";
import { byVersion, fileOf } from "../lib/versions";
import styles from "./ImageHashes.module.css";

export function ImageHashes({ system }: { system: SystemSummary }) {
  const text = useText().market.images;
  const { family, images } = system;
  const older = images.filter((image) => !supported(image));
  return (
    <section className={styles.hashes} aria-labelledby="hashes-title">
      <h2 id="hashes-title">{text.title}</h2>
      <Versions images={images.filter(supported)} familyName={family.name} />
      {older.length ? (
        <details>
          <summary>{text.older}</summary>
          <Versions images={older} familyName={family.name} />
        </details>
      ) : null}
    </section>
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
  const { id, arch, url, sha256, size_bytes } = image;
  const file = url ? fileOf(url) : undefined;
  return (
    <li>
      <p>
        <strong>{editionLabel(image, familyName, text.standard)}</strong>{" "}
        <span className="muted">
          {[arch, size_bytes ? sizeLabel(size_bytes, language) : undefined]
            .filter(Boolean)
            .join(" · ")}
        </span>{" "}
        <code className="note">{id}</code>
      </p>
      <p>
        {url ? (
          <a href={url}>{file ? <bdi dir="ltr">{file}</bdi> : text.downloadImage}</a>
        ) : (
          <a href={image.official_page ?? image.homepage}>{text.publisherPage}</a>
        )}
      </p>
      {sha256 ? (
        <p className={styles.hash}>
          <code>{sha256}</code> <CopyButton value={sha256} label={text.images.copy(id)} />
        </p>
      ) : (
        <p className="note">{text.images.noHash}</p>
      )}
    </li>
  );
}
