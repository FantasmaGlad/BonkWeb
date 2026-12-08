import { RELEASES } from "../../../data/links";
import { RELEASE } from "../../../data/releases";
import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { wholeNumber } from "../../../shared/catalog/format";
import { Badge } from "./Badge";

export function DownloadCount() {
  const text = useText().home;
  const language = useLanguage();
  if (RELEASE.downloads === null) return null;
  return (
    <Badge
      label={text.downloads}
      value={wholeNumber(RELEASE.downloads, language)}
      href={RELEASES}
      title={text.downloadsTitle}
    />
  );
}
