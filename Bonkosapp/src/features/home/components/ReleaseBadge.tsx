import { RELEASES } from "../../../data/links";
import { RELEASE } from "../../../data/releases";
import { useText } from "../../../i18n/I18nProvider";
import { Badge } from "./Badge";

// Same form as the release title on GitHub: version, then the release day.
export function ReleaseBadge() {
  const text = useText().home;
  return (
    <Badge
      label={text.version}
      value={`${RELEASE.version} (${RELEASE.published})`}
      href={RELEASES}
      title={text.versionTitle}
    />
  );
}
