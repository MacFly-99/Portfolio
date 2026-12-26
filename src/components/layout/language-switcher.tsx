"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Globe, Check, ChevronDown } from "lucide-react";

const LOCALE_NAMES: Record<Locale, { native: string; code: string }> = {
  fr: { native: "Français", code: "FR" },
  en: { native: "English", code: "EN" },
  es: { native: "Español", code: "ES" },
  it: { native: "Italiano", code: "IT" },
  de: { native: "Deutsch", code: "DE" },
  zh: { native: "中文", code: "ZH" },
  th: { native: "ไทย", code: "TH" },
  ko: { native: "한국어", code: "KO" },
  ja: { native: "日本語", code: "JA" },
  ar: { native: "العربية", code: "AR" },
};

interface LanguageSwitcherProps {
  variant?: "desktop" | "mobile";
  onSelect?: () => void;
}

export function LanguageSwitcher({
  variant = "desktop",
  onSelect,
}: LanguageSwitcherProps) {
  const t = useTranslations("Navigation");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen || variant !== "desktop") return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, variant]);

  const handleLocaleChange = (nextLocale: Locale) => {
    setIsOpen(false);
    onSelect?.();

    if (nextLocale === locale) return;

    const search = typeof window !== "undefined" ? window.location.search : "";
    const hash = typeof window !== "undefined" ? window.location.hash : "";

    router.replace(`${pathname}${search}${hash}`, { locale: nextLocale });
  };

  if (variant === "mobile") {
    return (
      <div className="px-6 pb-6 pt-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground/50 mb-3 px-4">
          <Globe className="w-4 h-4" aria-hidden="true" />
          <span>{t("languageSwitcherLabel")}</span>
        </div>
        <div
          className="grid grid-cols-2 gap-2"
          role="group"
          aria-label={t("languageSwitcherLabel")}
        >
          {routing.locales.map((loc) => {
            const isActive = loc === locale;
            const info = LOCALE_NAMES[loc];
            return (
              <button
                key={loc}
                type="button"
                onClick={() => handleLocaleChange(loc)}
                aria-current={isActive ? "true" : undefined}
                className={`flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-accent/10 border-accent/40 text-accent"
                    : "bg-white/5 border-white/10 text-foreground/80 hover:bg-white/10"
                }`}
              >
                <span lang={loc} dir={loc === "ar" ? "rtl" : "ltr"}>
                  {info.native}
                </span>
                <span className="text-xs opacity-60 font-mono">
                  {info.code}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const currentInfo = LOCALE_NAMES[locale];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={t("languageSwitcherLabel")}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="flex items-center gap-1.5 h-10 px-3 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-foreground/80 hover:bg-accent hover:text-white transition-colors cursor-pointer"
      >
        <Globe className="w-4 h-4" aria-hidden="true" />
        <span className="font-mono text-xs tracking-wide">
          {currentInfo.code}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={t("languageSwitcherLabel")}
          className="absolute inset-e-0 mt-2 w-48 rounded-xl border border-white/10 bg-background/95 backdrop-blur-md shadow-xl p-1.5 z-50"
        >
          {routing.locales.map((loc) => {
            const isActive = loc === locale;
            const info = LOCALE_NAMES[loc];
            return (
              <button
                key={loc}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => handleLocaleChange(loc)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                  isActive
                    ? "bg-accent/10 text-accent font-semibold"
                    : "text-foreground/80 hover:bg-white/5"
                }`}
              >
                <span
                  lang={loc}
                  dir={loc === "ar" ? "rtl" : "ltr"}
                  className="text-start"
                >
                  {info.native}
                </span>
                <span className="flex items-center gap-1.5 shrink-0">
                  <span className="text-xs opacity-50 font-mono">
                    {info.code}
                  </span>
                  {isActive && (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
