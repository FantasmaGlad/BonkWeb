/** Text may hold `code` and [label](address); command lines are never translated. */
export type GuideBlock =
  | { kind: "text"; text: string }
  | { kind: "steps"; items: readonly string[] }
  | { kind: "command"; value: string };

export type Guide = {
  id: string;
  title: string;
  summary: string;
  blocks: readonly GuideBlock[];
};
