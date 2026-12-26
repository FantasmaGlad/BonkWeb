import type { LocalText } from "../../../i18n/language";
import { Rows } from "../../../shared/components/Rows";
import type { CommandRow } from "../../../types/command";

export type SaidText = (text: LocalText) => string;

export function OptionRows({ rows, textOf }: { rows: readonly CommandRow[]; textOf: SaidText }) {
  return (
    <Rows rows={rows.map(({ flag, text }) => ({ term: `\`${flag}\``, text: textOf(text) }))} />
  );
}
