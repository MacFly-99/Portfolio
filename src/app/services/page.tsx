import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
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

// SEO spécifique à la page Services
export const metadata: Metadata = {
  title: "Mes Services",
  description:
    "Découvrez mes prestations de développement web : création de sites vitrines, MVP, applications web sur mesure, maintenance et optimisation SEO. Devis gratuit.",
  openGraph: {
    title: "Mes Services | Matteo Ventura",
    description:
      "Création de sites web, applications sur mesure et maintenance. Performance, sécurité et design au rendez-vous.",
  },
};

export default async function ServicesPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  // JSON-LD pour le SEO (Référencement des services)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Matteo Ventura - Développeur Web",
    description:
      "Services de développement web full stack : sites vitrines, applications web, maintenance et optimisation.",
    url: "https://matteo-ventura-portfolio.vercel.app/services",
    priceRange: "€€",
    areaServed: "France",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services de développement web",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Création de Site Vitrine",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Développement MVP / Application Web",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Maintenance & TMA",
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
            Mes <span className="text-accent">Services</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
            Que vous ayez besoin d&apos;une simple vitrine pour développer votre
            activité ou d&apos;une application web complexe, je vous accompagne
            de la conception à la mise en production.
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
                Mes Offres
              </h2>
            </div>

            <div className="space-y-4">
              {/* Offre 1 */}
              <div className="rounded-xl border border-white/10 bg-background/40 backdrop-blur-md p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] group">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                      Site Vitrine
                    </h3>
                    <p className="text-foreground/70 text-sm">
                      Parfait pour présenter votre activité, vos services et
                      générer des contacts. Design sur mesure, rapide et
                      optimisé pour le référencement (SEO).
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
                      MVP / Application Web
                    </h3>
                    <p className="text-foreground/70 text-sm">
                      Développement de solutions sur mesure : espaces membres,
                      tableaux de bord, SaaS, e-commerce. Architecture robuste
                      et évolutive.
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
                      Maintenance & TMA
                    </h3>
                    <p className="text-foreground/70 text-sm">
                      Mises à jour de sécurité, corrections de bugs,
                      améliorations continues et support technique pour
                      pérenniser votre projet.
                    </p>
                  </div>
                </div>
              </div>

              {/* Encart Devis / Budget (Style Flyer) */}
              <div className="rounded-xl border border-accent/40 bg-accent/5 backdrop-blur-md p-6 mt-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-linear-to-r from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="flex items-start gap-4 relative z-10">
                  <AlertTriangle className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-lg font-bold text-accent mb-1 uppercase tracking-wide">
                      Devis gratuit et tarifs adaptés à votre budget !
                    </h3>
                    <p className="text-foreground/80 text-sm">
                      Chaque projet est unique. Discutons ensemble de vos
                      besoins pour trouver la solution la plus adaptée.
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
                Mes Engagements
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
                    Performance & Optimisation (SEO)
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    Des scores de référencement optimaux (Lighthouse), et une
                    expérience utilisateur fluide et agréable.
                  </p>
                </div>
              </div>

              {/* Engagement 2 */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-white/5 rounded-lg text-accent mt-1">
                  <Accessibility size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-1">Accessibilité</h3>
                  <p className="text-foreground/70 text-sm">
                    Des sites conçus pour être utilisables par tous, respectant
                    les normes WCAG.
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
                    Audit & Sécurisation Web
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    Protection de vos données et de celles de vos utilisateurs
                    (RGPD, failles XSS, CSRF).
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
                    Architecture Cloud & Déploiement
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    Mise en place d&apos;infrastructures modernes (Vercel,
                    CI/CD) pour des déploiements sans interruption.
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
                    Design Responsive & UI/UX
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    Une expérience parfaite sur mobile, tablette et ordinateur,
                    avec un design moderne et intuitif.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* SECTION REPONSE GARANTIE 24H */}
        <section className="max-w-4xl mx-auto mb-20">
          <div className="rounded-2xl border-2 border-accent/40 bg-linear-to-br from-accent/10 via-background/60 to-background p-8 text-center relative overflow-hidden shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)]">
            <div className="absolute inset-0 bg-accent/5 opacity-50" />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center border border-accent/30 shadow-[0_0_20px_rgba(59,130,246,0.2)] mb-2">
                <Clock className="w-8 h-8 text-accent" />
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-foreground uppercase tracking-wide">
                Réponse garantie sous 24h
              </h2>
              <p className="text-foreground/70 max-w-xl text-center">
                Besoin d&apos;un devis ou d&apos;une simple information ? Je
                m&apos;engage à vous répondre dans les 24 heures ouvrées.
              </p>
            </div>
          </div>
        </section>

        {/* CALL TO ACTION FINAL */}
        <section className="text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-6">
            Prêt à donner vie à votre projet ?
          </h2>
          <p className="text-foreground/70 mb-8 max-w-2xl mx-auto">
            Discutons de vos idées, de vos besoins et de la meilleure façon de
            les concrétiser ensemble.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-accent/90 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:scale-105 active:scale-95 cursor-pointer"
          >
            Démarrer un projet
            <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </div>
    </>
  );
}
