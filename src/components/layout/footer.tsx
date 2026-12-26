import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const NAV_LINKS = [
  { href: "/projets", key: "projets" },
  { href: "/services", key: "services" },
  { href: "/a-propos", key: "aPropos" },
  { href: "/contact", key: "contact" },
  { href: "/cv", key: "cv" },
] as const;

const LEGAL_LINKS = [
  { href: "/mentions-legales", key: "legal" },
  { href: "/politique-de-confidentialite", key: "privacy" },
] as const;

export async function Footer() {
  const tNav = await getTranslations("Navigation");
  const tFooter = await getTranslations("Footer");

  return (
    <footer className="border-t border-white/10 bg-background/50 mt-auto">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-foreground/70 hover:text-accent transition-colors"
              >
                {tNav(link.key)}
              </Link>
            ))}
          </nav>

          {/* Liens légaux + GitHub */}
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-foreground/70 hover:text-accent transition-colors"
              >
                {tFooter(link.key)}
              </Link>
            ))}
            <a
              href="https://github.com/MacFly-99"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/70 hover:text-accent transition-colors"
            >
              {tFooter("github")}
            </a>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-foreground/50">
          © {new Date().getFullYear()} Matteo DevWeb. {tFooter("rights")}
        </div>
      </div>
    </footer>
  );
}
