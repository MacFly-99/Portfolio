import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageBackground } from "@/components/layout/page-background";
import { ThemeToggle } from "@/components/theme-toggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Configuration du viewport (couleur de la barre d'adresse sur mobile)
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

// Métadonnées SEO complètes
export const metadata: Metadata = {
  metadataBase: new URL("https://matteo-devweb-portfolio.vercel.app/"),

  // Titre et description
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

  // Favicons et Manifest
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

  // Open Graph (pour Facebook, LinkedIn, etc.)
  openGraph: {
    type: "website",
    locale: "fr_FR",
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

  // Twitter Cards
  twitter: {
    card: "summary_large_image",
    title: "Matteo DevWeb - Développeur Web Full Stack",
    description: "Portfolio de Matteo DevWeb, développeur web full stack.",
    images: ["/images/og-image.png"],
  },

  // Canonical URL (évite le contenu dupliqué)
  alternates: {
    canonical: "/",
  },

  // Directives pour les robots
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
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
      </body>
    </html>
  );
}
