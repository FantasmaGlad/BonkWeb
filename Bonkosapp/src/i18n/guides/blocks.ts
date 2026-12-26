import type { Row } from "../../shared/components/Rows";
import type { GuideBlock } from "../../types/guide";

export const text = (said: string): GuideBlock => ({ kind: "text", text: said });

export const steps = (...items: string[]): GuideBlock => ({ kind: "steps", items });

export const rows = (...said: [term: string, text: string][]): GuideBlock => ({
  kind: "rows",
  rows: said.map(([term, text]): Row => ({ term, text })),
});
