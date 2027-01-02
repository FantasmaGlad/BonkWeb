import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { dateLabel } from "../../../shared/catalog/format";
import type { CatalogImage } from "../../../types/catalog";

export function StaleNote({ image }: { image: CatalogImage }) {
  const text = useText().market.images;
  const language = useLanguage();
  return image.status === "stale" && image.checked ? (
    <p className="notice">{text.stale(dateLabel(image.checked, language))}</p>
  ) : null;
}
