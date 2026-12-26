import { routing, defaultLocale } from "@/i18n/routing";

export const SITE_URL = "https://matteo-devweb-portfolio.vercel.app";

export function getLocalizedPath(locale: string, pathname: string): string {
  const cleanPath = pathname === "/" ? "" : pathname.replace(/\/$/, "");

  if (locale === defaultLocale) {
    return cleanPath || "/";
  }

  return `/${locale}${cleanPath}`;
}

export function getAbsoluteUrl(locale: string, pathname: string): string {
  const localizedPath = getLocalizedPath(locale, pathname);

  if (localizedPath === "/") {
    return `${SITE_URL}/`;
  }

  return `${SITE_URL}${localizedPath}`;
}

export function buildAlternates(
  locale: string,
  pathname: string,
): {
  canonical: string;
  languages: Record<string, string>;
} {
  const languages: Record<string, string> = {};

  for (const loc of routing.locales) {
    languages[loc] = getAbsoluteUrl(loc, pathname);
  }

  return {
    canonical: getAbsoluteUrl(locale, pathname),
    languages,
  };
}
