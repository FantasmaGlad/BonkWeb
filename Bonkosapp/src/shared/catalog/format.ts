import { DRIVE_SIZES_GB } from "../../data/categories";
import { entryOf, type Language } from "../../i18n/language";

const unitsOf = (language: Language) =>
  language === "fr" ? { mb: "Mo", gb: "Go" } : { mb: "MB", gb: "GB" };

const formatTag = (language: Language): string =>
  language === "ar" || language === "hi" ? `${language}-u-nu-latn` : entryOf(language).tag;

const decimal = (value: string, language: Language) =>
  language === "fr" || language === "es" ? value.replace(".", ",") : value;

export const sizeLabel = (bytes: number, language: Language): string =>
  bytes < 1e8
    ? `${Math.round(bytes / 1e6)} ${unitsOf(language).mb}`
    : `${decimal((bytes / 1e9).toFixed(1), language)} ${unitsOf(language).gb}`;

export const wholeNumber = (value: number, language: Language): string =>
  new Intl.NumberFormat(formatTag(language)).format(value);

export const ramLabel = (megabytes: number, language: Language): string =>
  megabytes < 1024
    ? `${megabytes} ${unitsOf(language).mb}`
    : `${decimal(String(Number((megabytes / 1024).toFixed(1))), language)} ${unitsOf(language).gb}`;

export const driveFor = (bytes: number): number | undefined =>
  DRIVE_SIZES_GB.find((size) => size * 1e9 >= bytes);

export const listLabel = (items: readonly string[], language: Language): string =>
  new Intl.ListFormat(formatTag(language), { type: "conjunction" }).format(items);

export const dateLabel = (
  iso: string,
  language: Language,
  dateStyle: "long" | "medium" = "long",
): string =>
  new Intl.DateTimeFormat(formatTag(language), { dateStyle, timeZone: "UTC" }).format(
    new Date(iso),
  );
