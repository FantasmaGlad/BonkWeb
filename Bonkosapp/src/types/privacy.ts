import type { GuidePart } from "./guide";

export type PrivacyText = {
  intro: string;
  version: (date: string) => string;
  parts: readonly GuidePart[];
};
