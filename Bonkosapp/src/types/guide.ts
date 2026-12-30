import type { FigureId } from "../data/figures/figure";
import type { GuidePageId } from "../data/guidePages";
import type { Row } from "../shared/components/Rows";

export type Shape = { src: string; dense?: string; width: number; height: number };

type Picture = { wide: Shape; narrow?: Shape };

export type Figure = { id: FigureId; light: Picture; dark?: Picture };

export type GuideBlock =
  | { kind: "text"; text: string }
  | { kind: "steps"; items: readonly string[]; start?: number }
  | { kind: "command"; value: string }
  | { kind: "rows"; rows: readonly Row[] }
  | { kind: "figure"; figure: Figure; alt: string; caption: string };

export type FigureBlock = Extract<GuideBlock, { kind: "figure" }>;

export type GuideVideo = {
  sources: readonly { src: string; type: string }[];
  poster: string;
  width: number;
  height: number;
  label: string;
};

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
  video?: GuideVideo;
  parts: readonly GuidePart[];
};

export type GuidePagesText = Record<GuidePageId, GuidePageText>;
