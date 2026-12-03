import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ⚠️ Placeholder SEO de base — sera enrichi à l'étape 6 (sitemap, robots, JSON-LD)
export const metadata: Metadata = {
  title: {
    default: "[TON_NOM] — Portfolio",
    template: "%s | [TON_NOM]",
  },
  description:
    "[TON_NOM], développeur. Portfolio de projets, compétences et contact.",
  metadataBase: new URL("https://[TON_DOMAINE].com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </Providers>
      </body>
    </html>
  );
}
