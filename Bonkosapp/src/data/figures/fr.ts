import { figuresOf } from "./figure";

export const figureFr = figuresOf(
  "fr",
  import.meta.glob<string>("../../assets/figures/*-fr-*.webp", {
    eager: true,
    query: "?url&no-inline",
    import: "default",
  }),
);
