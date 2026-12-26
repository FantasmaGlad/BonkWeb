import type { GuidePageId } from "../data/guidePages";
import type { Row } from "../shared/components/Rows";

export type GuideBlock =
  | { kind: "text"; text: string }
  | { kind: "steps"; items: readonly string[] }
  | { kind: "command"; value: string }
  | { kind: "rows"; rows: readonly Row[] };

export type GuidePart = {
  id: string;
  title: string;
  summary?: string;
  blocks: readonly GuideBlock[];
};

export type Guide = GuidePart & { summary: string };

export type GuidePageText = {
  title: string;
  description: string;
  intro: string;
  parts: readonly GuidePart[];
};

export type GuidePagesText = Record<GuidePageId, GuidePageText>;
