import type { Figure, Shape } from "../../types/guide";
import SIZES from "./sizes.json";

export type FigureLanguage = "en" | "fr";
export type FigureId = keyof typeof SIZES;

type Size = { width: number; height: number };
type Sizes = { dark: boolean; wide: Size; narrow?: Size };

export const FIGURE_SIZES: Record<FigureId, Record<FigureLanguage, Sizes>> = SIZES;

const fileName = (path: string): string => path.slice(path.lastIndexOf("/") + 1);

export const figuresOf = (language: FigureLanguage, images: Record<string, string>) => {
  const urls = new Map(Object.entries(images).map(([path, url]) => [fileName(path), url]));
  const urlOf = (name: string): string => {
    const url = urls.get(`${name}.webp`);
    if (!url) {
      throw new Error(`${name}.webp: no such image`);
    }
    return url;
  };
  return (id: FigureId): Figure => {
    const { dark, wide, narrow } = FIGURE_SIZES[id][language];
    const inTheme = (theme: string): { wide: Shape; narrow?: Shape } => {
      const name = `${id}-${language}-${theme}`;
      return {
        wide: { ...wide, src: urlOf(`${name}-wide`), dense: urlOf(`${name}-wide-2x`) },
        ...(narrow ? { narrow: { ...narrow, src: urlOf(`${name}-narrow`) } } : {}),
      };
    };
    return { id, light: inTheme("light"), ...(dark ? { dark: inTheme("dark") } : {}) };
  };
};
