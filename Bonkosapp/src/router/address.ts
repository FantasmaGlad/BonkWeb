import { type Language, localized } from "../i18n/language";

export type Params = Record<string, string | undefined>;

export const buildHref = (to: string, language: Language, params: Params = {}): string => {
  const [base = to, hash] = to.split("#");
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) {
      query.set(key, value);
    }
  }
  const text = query.toString();
  return `${localized(base, language)}${text ? `?${text}` : ""}${hash ? `#${hash}` : ""}`;
};

export const patchSearch = (currentSearch: string, patch: Params): string => {
  const query = new URLSearchParams(currentSearch);
  for (const [key, value] of Object.entries(patch)) {
    if (value) {
      query.set(key, value);
    } else {
      query.delete(key);
    }
  }
  const text = query.toString();
  return text ? `?${text}` : "";
};

export const normalizePath = (path: string): string => (path.endsWith("/") ? path : `${path}/`);
