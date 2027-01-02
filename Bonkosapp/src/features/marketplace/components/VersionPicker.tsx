import { useText } from "../../../i18n/I18nProvider";
import type { CatalogImage } from "../../../types/catalog";
import type { ImageSelection } from "../hooks/useImageSelection";
import { useVersionLabel } from "../hooks/useVersionLabel";
import styles from "./VersionPicker.module.css";

export function VersionPicker({ selection }: { selection: ImageSelection }) {
  const text = useText().market;
  const versionLabel = useVersionLabel();
  const { selected, choices } = selection;
  const archived = choices.versions.filter((image) => image.channel === "archive");
  const current = choices.versions.filter((image) => image.channel !== "archive");
  const option = (image: CatalogImage) => (
    <option key={image.id} value={image.id}>
      {versionLabel(image)}
    </option>
  );
  return (
    <div className={`scripted ${styles.picker}`}>
      <label>
        <span className="note">{text.version}</span>
        <select value={selected.id} onChange={(event) => selection.setVersion(event.target.value)}>
          {current.map(option)}
          {archived.length ? (
            <optgroup label={text.archives}>{archived.map(option)}</optgroup>
          ) : null}
        </select>
      </label>
      <label>
        <span className="note">{text.architecture}</span>
        <select value={selected.arch} onChange={(event) => selection.setArch(event.target.value)}>
          {choices.architectures.map((arch) => (
            <option key={arch}>{arch}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
