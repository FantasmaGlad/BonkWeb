import { BOOT_KEYS, type BootKeyId } from "../../data/bootKeys";
import type { Row } from "../../shared/components/Rows";
import type { Figure, FigureBlock, GuideBlock } from "../../types/guide";

export const text = (said: string): GuideBlock => ({ kind: "text", text: said });

export const steps = (...items: string[]): GuideBlock => ({ kind: "steps", items });

export const stepsFrom = (start: number, ...items: string[]): GuideBlock => ({
  kind: "steps",
  items,
  start,
});

export const rows = (...said: [term: string, text: string][]): GuideBlock => ({
  kind: "rows",
  rows: said.map(([term, text]): Row => ({ term, text })),
});

export const figure = (shown: Figure, alt: string, caption: string): FigureBlock => ({
  kind: "figure",
  figure: shown,
  alt,
  caption,
});

export const bootKeys = (
  said: Record<BootKeyId, readonly [term: string, text: string]>,
  page: string,
): GuideBlock =>
  rows(
    ...(Object.keys(BOOT_KEYS) as BootKeyId[]).map((id): [string, string] => {
      const [term, text] = said[id];
      const { brand, source } = BOOT_KEYS[id];
      return [term, `${text} [${page.replace("{brand}", brand)}](${source})`];
    }),
  );
