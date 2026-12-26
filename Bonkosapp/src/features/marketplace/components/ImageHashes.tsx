import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { sizeLabel } from "../../../shared/catalog/format";
import { supported } from "../../../shared/catalog/images";
import { CopyButton } from "../../../shared/components/CopyButton";
import type { CatalogImage } from "../../../types/catalog";
import type { SystemSummary } from "../../../types/system";
import type { SystemPageLabels } from "../../../types/systemPage";
import { useVersionLabel } from "../hooks/useVersionLabel";
import { editionLabel } from "../lib/selection";
import { byVersion, fileOf } from "../lib/versions";
import styles from "./ImageHashes.module.css";

type Shown = { familyName: string; labels: SystemPageLabels };

export function ImageHashes({
  system,
  labels,
}: {
  system: SystemSummary;
  labels: SystemPageLabels;
}) {
  const { family, images } = system;
  const older = images.filter((image) => !supported(image));
  const shown = { familyName: family.name, labels };
  return (
    <section className={styles.hashes} aria-labelledby="hashes-title">
      <h2 id="hashes-title">{labels.hashes}</h2>
      <Versions images={images.filter(supported)} {...shown} />
      {older.length ? (
        <details>
          <summary>{labels.older}</summary>
          <Versions images={older} {...shown} />
        </details>
      ) : null}
    </section>
  );
}

function Versions({ images, ...shown }: Shown & { images: readonly CatalogImage[] }) {
  const versionLabel = useVersionLabel();
  return byVersion(images).map((group) => (
    <div key={group[0].version} className={styles.version}>
      <h3>{versionLabel(group[0])}</h3>
      <ul>
        {group.map((image) => (
          <ImageRow key={image.id} image={image} {...shown} />
        ))}
      </ul>
    </div>
  ));
}

function ImageRow({ image, familyName, labels }: Shown & { image: CatalogImage }) {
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
          <code>{sha256}</code> <CopyButton value={sha256} />
        </p>
      ) : (
        <p className="note">{labels.noHash}</p>
      )}
    </li>
  );
}
