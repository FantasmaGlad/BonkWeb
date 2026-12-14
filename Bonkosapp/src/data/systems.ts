import type { Stated } from "../types/system";

export const PUBLISHER_DRIVES: Readonly<Record<string, Stated>> = {
  tails: { value: 8, source: "https://tails.net/doc/about/requirements/" },
};
