"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/layout/language-switcher";

const NAV_LINKS = [
  { href: "/projets", key: "projets" },
  { href: "/services", key: "services" },
  { href: "/a-propos", key: "aPropos" },
  { href: "/contact", key: "contact" },
  { href: "/cv", key: "cv" },
] as const;

export function Header() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMobileMenuOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-60 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 text-lg font-bold tracking-tight hover:text-accent transition-colors z-70 relative cursor-pointer group"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div className="relative w-8 h-8 md:w-9 md:h-9 overflow-hidden rounded-lg border border-white/10 bg-white/5 group-hover:border-accent/50 transition-colors">
            <Image
              src="/logo-matteo-devweb.webp"
              alt="Logo Matteo DevWeb"
              fill
              sizes="40px"
              className="object-cover"
              priority
            />
          </div>
          <span>{t("brand")}</span>
        </Link>

        <div className="hidden md:flex items-center gap-4 lg:gap-6">
          <nav className="flex items-center gap-4 lg:gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-accent cursor-pointer ${
                  pathname.startsWith(link.href)
                    ? "text-accent"
                    : "text-foreground/80"
                }`}
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitcher variant="desktop" />
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-4 md:hidden z-70 relative">
          <ThemeToggle />
          <button
            type="button"
            className="p-2 text-foreground cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>

        <div
          className={`fixed inset-0 top-16 z-50 h-[calc(100vh-4rem)] bg-background transition-all duration-300 ease-in-out md:hidden flex flex-col overflow-y-auto ${
            isMobileMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <nav className="flex flex-col gap-2 p-6 mt-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-2xl font-semibold p-4 rounded-xl transition-colors cursor-pointer ${
                  pathname.startsWith(link.href)
                    ? "bg-accent/10 text-accent"
                    : "text-foreground hover:bg-white/5"
                }`}
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>

          <div className="mt-auto border-t border-white/10 pt-4">
            <LanguageSwitcher
              variant="mobile"
              onSelect={() => setIsMobileMenuOpen(false)}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
