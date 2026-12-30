import { figuresOf } from "./figure";

export const figureEn = figuresOf(
  "en",
  import.meta.glob<string>("../../assets/figures/*-en-*.webp", {
    eager: true,
    query: "?url&no-inline",
    import: "default",
  }),
);
