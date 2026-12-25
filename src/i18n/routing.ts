import { defineRouting } from "next-intl/routing";

export const locales = [
  "fr",
  "en",
  "es",
  "it",
  "de",
  "zh",
  "th",
  "ko",
  "ja",
  "ar",
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export const rtlLocales: readonly Locale[] = ["ar"];

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "as-needed",
});
