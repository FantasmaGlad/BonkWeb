import { Rows } from "../../../shared/components/Rows";
import type { CommandRow } from "../../../types/command";
import { useCommandText } from "../hooks/useCommandText";

export function OptionRows({ rows }: { rows: readonly CommandRow[] }) {
  const said = useCommandText();
  return <Rows rows={rows.map(({ flag, text }) => ({ term: `\`${flag}\``, text: said(text) }))} />;
}
