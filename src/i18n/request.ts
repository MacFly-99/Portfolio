import { getRequestConfig } from "next-intl/server";
import { routing, type Locale } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;

  const locale = routing.locales.includes(requested as Locale)
    ? (requested as Locale)
    : routing.defaultLocale;

  const baseMessages = (await import(`../messages/${locale}.json`)).default;
  const projectMessages = (await import(`../messages/projects/${locale}.json`))
    .default;
  const skillMessages = (await import(`../messages/skills/${locale}.json`))
    .default;
  const cvMessages = (await import(`../messages/cv/${locale}.json`)).default;
  const legalMessages = (await import(`../messages/legal/${locale}.json`))
    .default;

  return {
    locale,
    messages: {
      ...baseMessages,
      ...projectMessages,
      ...skillMessages,
      ...cvMessages,
      ...legalMessages,
      Metadata: {
        ...baseMessages.Metadata,
        ...projectMessages.Metadata,
        ...cvMessages.Metadata,
        ...legalMessages.Metadata,
      },
    },
  };
});
