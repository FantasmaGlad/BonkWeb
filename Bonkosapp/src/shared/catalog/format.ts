import { DRIVE_SIZES_GB } from "../../data/categories";
import type { Language } from "../../i18n/language";

const UNITS: Record<Language, { mb: string; gb: string }> = {
  en: { mb: "MB", gb: "GB" },
  fr: { mb: "Mo", gb: "Go" },
};

const decimal = (value: string, language: Language) =>
  language === "fr" ? value.replace(".", ",") : value;

export const sizeLabel = (bytes: number, language: Language): string =>
  bytes < 1e8
    ? `${Math.round(bytes / 1e6)} ${UNITS[language].mb}`
    : `${decimal((bytes / 1e9).toFixed(1), language)} ${UNITS[language].gb}`;

export const wholeNumber = (value: number, language: Language): string =>
  new Intl.NumberFormat(language).format(value);

export const ramLabel = (megabytes: number, language: Language): string =>
  megabytes < 1024
    ? `${megabytes} ${UNITS[language].mb}`
    : `${decimal(String(Number((megabytes / 1024).toFixed(1))), language)} ${UNITS[language].gb}`;

export const driveFor = (bytes: number): number | undefined =>
  DRIVE_SIZES_GB.find((size) => size * 1e9 >= bytes);

export const listLabel = (items: readonly string[], language: Language): string =>
  new Intl.ListFormat(language, { type: "conjunction" }).format(items);

export const dateLabel = (
  iso: string,
  language: Language,
  dateStyle: "long" | "medium" = "long",
): string =>
  new Intl.DateTimeFormat(language, { dateStyle, timeZone: "UTC" }).format(new Date(iso));
