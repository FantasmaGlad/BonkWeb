import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { type LocalText, said } from "../../../i18n/language";

export const useCommandText = (): ((text: LocalText) => string) => {
  const language = useLanguage();
  const { commandTexts } = useText().install;
  return (text) => commandTexts[text.en] ?? said(text, language);
};
