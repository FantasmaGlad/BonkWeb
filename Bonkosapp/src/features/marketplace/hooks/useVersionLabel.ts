import { useText } from "../../../i18n/I18nProvider";
import type { CatalogImage } from "../../../types/catalog";

export function useVersionLabel(): (image: CatalogImage) => string {
  const { lts, endOfLife } = useText().market;
  const states: Partial<Record<CatalogImage["channel"], string>> = {
    lts,
    end_of_life: endOfLife,
  };
  return ({ version, channel }) => [version, states[channel]].filter(Boolean).join(" · ");
}
