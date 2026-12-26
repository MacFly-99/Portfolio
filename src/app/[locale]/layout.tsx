import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import "../globals.css";
import { Providers } from "../providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageBackground } from "@/components/layout/page-background";
import { ThemeToggle } from "@/components/theme-toggle";
import { routing, rtlLocales, type Locale } from "@/i18n/routing";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

const OG_LOCALES: Record<Locale, string> = {
  fr: "fr_FR",
  en: "en_US",
  es: "es_ES",
  it: "it_IT",
  de: "de_DE",
  zh: "zh_CN",
  th: "th_TH",
  ko: "ko_KR",
  ja: "ja_JP",
  ar: "ar_SA",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const ogLocale = OG_LOCALES[locale as Locale] ?? "fr_FR";

  return {
    metadataBase: new URL("https://matteo-devweb-portfolio.vercel.app/"),

    title: {
      default: "Matteo DevWeb — Développeur Web Full Stack",
      template: "%s | Matteo DevWeb",
    },
    description:
      "Portfolio de Matteo DevWeb, développeur web full stack spécialisé en frameworks modernes tant frontend que backend. Découvrez mes projets, mon parcours et contactez-moi.",
    keywords: [
      "Matteo DevWeb",
      "Développeur Web",
      "Full Stack",
      "Frontend",
      "Backend",
      "Portfolio",
    ],
    authors: [{ name: "Matteo DevWeb" }],
    creator: "Matteo DevWeb",

    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    manifest: "/site.webmanifest",

    openGraph: {
      type: "website",
      locale: ogLocale,
      url: "https://matteo-devweb-portfolio.vercel.app/",
      siteName: "Matteo DevWeb - Portfolio",
      title: "Matteo DevWeb - Développeur Web Full Stack",
      description: "Portfolio de Matteo DevWeb, développeur web full stack.",
      images: [
        {
          url: "/images/og-image.png",
          width: 1200,
          height: 630,
          alt: "Aperçu du portfolio de Matteo DevWeb",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: "Matteo DevWeb - Développeur Web Full Stack",
      description: "Portfolio de Matteo DevWeb, développeur web full stack.",
      images: ["/images/og-image.png"],
    },

    alternates: {
      languages: {
        fr: "/",
        en: "/en",
        es: "/es",
        it: "/it",
        de: "/de",
        zh: "/zh",
        th: "/th",
        ko: "/ko",
        ja: "/ja",
        ar: "/ar",
      },
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const messages = await getMessages();
  const isRtl = rtlLocales.includes(locale as Locale);

  return (
    <html lang={locale} dir={isRtl ? "rtl" : "ltr"} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <NextIntlClientProvider messages={messages}>
          <Providers
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            disableTransitionOnChange
            nonce={nonce}
          >
            <PageBackground />
            <Header />
            <main className="flex-1 relative z-10">{children}</main>
            <Footer />
            <ThemeToggle />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
