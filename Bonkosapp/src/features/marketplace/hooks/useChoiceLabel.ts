import { taxonomyOf, termLabel } from "../../../data/categories";
import { useLanguage, useText } from "../../../i18n/I18nProvider";
import type { Catalog } from "../../../types/catalog";
import type { Choice } from "../lib/filter";

export type ChoiceLabel = (choice: Choice, value: string) => string;

export function useChoiceLabel(catalog: Catalog): ChoiceLabel {
  const text = useText();
  const language = useLanguage();
  const { uses, bases } = taxonomyOf(catalog);
  const processors: Partial<Record<string, string>> = text.processors.names;
  const labels: Record<Choice, (value: string) => string> = {
    category: (use) => termLabel(uses, use, language),
    base: (base) => termLabel(bases, base, language),
    desktop: (desktop) => text.market.desktops[desktop] ?? desktop,
    arch: (arch) => processors[arch] ?? arch,
  };
  return (choice, value) => labels[choice](value);
}
