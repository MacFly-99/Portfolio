import type { Metadata } from "next";
import { headers } from "next/headers";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowRight,
  Code2,
  ShieldCheck,
  Gauge,
  Accessibility,
  Cloud,
  LayoutTemplate,
} from "lucide-react";
import { buildAlternates, SITE_URL } from "@/lib/seo";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.Services" });
  const alternates = buildAlternates(locale, "/services");

  return {
    title: t("title"),
    description: t("description"),
    alternates,
    openGraph: {
      title: `${t("title")} | Matteo Ventura`,
      description: t("description"),
      url: alternates.canonical,
    },
  };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Services");
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const localePath = locale === "fr" ? "" : `/${locale}`;

  // JSON-LD pour le SEO (Référencement des services)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: t("jsonLdName"),
    description: t("jsonLdDescription"),
    url: `${SITE_URL}${localePath}/services`,
    priceRange: "€€",
    areaServed: "France",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t("jsonLdCatalogName"),
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: t("jsonLdOffer1"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: t("jsonLdOffer2"),
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: t("jsonLdOffer3"),
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-6xl">
        {/* HERO SECTION */}
        <section className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            {t("heroTitlePrefix")}
            <span className="text-accent">{t("heroTitleAccent")}</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
            {t("heroSubtitle")}
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          {/* SECTION MES OFFRES */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-accent/10 rounded-lg text-accent">
                <Code2 size={28} />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                {t("offersTitle")}
              </h2>
            </div>

            <div className="space-y-4">
              {/* Offre 1 */}
              <div className="rounded-xl border border-white/10 bg-background/40 backdrop-blur-md p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] group">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                      {t("offer1Title")}
                    </h3>
                    <p className="text-foreground/70 text-sm">
                      {t("offer1Description")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Offre 2 */}
              <div className="rounded-xl border border-white/10 bg-background/40 backdrop-blur-md p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] group">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                      {t("offer2Title")}
                    </h3>
                    <p className="text-foreground/70 text-sm">
                      {t("offer2Description")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Offre 3 */}
              <div className="rounded-xl border border-white/10 bg-background/40 backdrop-blur-md p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] group">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                      {t("offer3Title")}
                    </h3>
                    <p className="text-foreground/70 text-sm">
                      {t("offer3Description")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Encart Devis / Budget (Style Flyer) */}
              <div className="rounded-xl border border-accent/40 bg-accent/5 backdrop-blur-md p-6 mt-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-linear-to-r from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rtl:bg-linear-to-l" />
                <div className="flex items-start gap-4 relative z-10">
                  <AlertTriangle className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-bold text-accent mb-1 uppercase tracking-wide">
                      {t("budgetTitle")}
                    </h3>
                    <p className="text-foreground/80 text-sm">
                      {t("budgetDescription")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION ENGAGEMENTS */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-accent/10 rounded-lg text-accent">
                <ShieldCheck size={28} />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                {t("commitmentsTitle")}
              </h2>
            </div>

            <div className="rounded-xl border border-white/10 bg-background/40 backdrop-blur-md p-6 md:p-8 space-y-6">
              {/* Engagement 1 */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg text-accent mt-1">
                  <Gauge size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">
                    {t("commitment1Title")}
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    {t("commitment1Description")}
                  </p>
                </div>
              </div>

              {/* Engagement 2 */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg text-accent mt-1">
                  <Accessibility size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">
                    {t("commitment2Title")}
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    {t("commitment2Description")}
                  </p>
                </div>
              </div>

              {/* Engagement 3 */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg text-accent mt-1">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">
                    {t("commitment3Title")}
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    {t("commitment3Description")}
                  </p>
                </div>
              </div>

              {/* Engagement 4 */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg text-accent mt-1">
                  <Cloud size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">
                    {t("commitment4Title")}
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    {t("commitment4Description")}
                  </p>
                </div>
              </div>

              {/* Engagement 5 */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg text-accent mt-1">
                  <LayoutTemplate size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">
                    {t("commitment5Title")}
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    {t("commitment5Description")}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* SECTION REPONSE GARANTIE 24H */}
        <section className="max-w-4xl mx-auto mb-20">
          <div className="rounded-2xl border-2 border-accent/40 bg-linear-to-br from-accent/10 via-background/60 to-background p-8 text-center relative overflow-hidden shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)] rtl:bg-linear-to-bl">
            <div className="absolute inset-0 bg-accent/5 opacity-50" />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center border border-accent/30 shadow-[0_0_20px_rgba(59,130,246,0.2)] mb-2">
                <Clock className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-foreground uppercase tracking-wide">
                {t("guaranteeTitle")}
              </h2>
              <p className="text-foreground/70 max-w-xl text-center">
                {t("guaranteeDescription")}
              </p>
            </div>
          </div>
        </section>

        {/* CALL TO ACTION FINAL */}
        <section className="text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-6">
            {t("ctaTitle")}
          </h2>
          <p className="text-foreground/70 mb-8 max-w-2xl mx-auto">
            {t("ctaDescription")}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-accent/90 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:scale-105 active:scale-95 cursor-pointer"
          >
            {t("ctaButton")}
            <ArrowRight className="w-5 h-5 rtl:-scale-x-100" />
          </Link>
        </section>
      </div>
    </>
  );
}
