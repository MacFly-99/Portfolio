import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FileText, Mail } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { skillsData } from "@/lib/skills";
import { buildAlternates, SITE_URL } from "@/lib/seo";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.About" });
  const alternates = buildAlternates(locale, "/a-propos");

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

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("About");
  const tSkills = await getTranslations("Skills");
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  const localePath = locale === "fr" ? "" : `/${locale}`;

  // JSON-LD pour le SEO : Identité et compétences pour les moteurs de recherche
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Matteo DevWeb",
    jobTitle: t("jsonLdJobTitle"),
    url: `${SITE_URL}${localePath}/a-propos`,
    sameAs: [
      "https://github.com/MacFly-99",
      "https://www.instagram.com/matteo.devweb",
    ],
    knowsAbout: skillsData.flatMap((category) => category.skills),
  };

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-5xl">
        {/* SECTION BIO / INTRO */}
        <section className="mb-20 md:mb-32">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            {/* Texte de présentation */}
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
                {t("greetingPrefix")}
                <span className="text-accent">{t("greetingName")}</span>
              </h1>

              <div className="prose prose-invert prose-lg text-foreground/80 leading-relaxed space-y-4">
                <p>{t("bio1")}</p>
                <p>{t("bio2")}</p>
                <p className="font-medium text-foreground">
                  👉 <em>{t("bio3")}</em>
                </p>
              </div>
            </div>

            {/* Photo de Profil & Boutons */}
            <div className="w-full md:w-64 shrink-0 flex flex-col items-center md:items-end gap-6">
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden border border-white/10 bg-muted flex items-center justify-center group shadow-2xl">
                <Image
                  src="/logo-matteo-devweb.webp"
                  alt="Matteo Ventura"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>

              {/* BOUTONS */}
              <div className="flex flex-col w-full gap-3">
                <Link
                  href="/cv"
                  className="w-full inline-flex items-center justify-center gap-2 bg-accent text-white px-6 py-3 rounded-xl font-semibold hover:bg-accent/90 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  {t("ctaCv")}
                </Link>
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-foreground px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-foreground/70" />
                  {t("ctaContact")}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION COMPÉTENCES */}
        <section>
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              {t("skillsTitle")}
            </h2>
            <p className="text-foreground/70 text-lg">{t("skillsSubtitle")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {skillsData.map((category) => {
              const title = tSkills(`categories.${category.id}.title`);
              const description = tSkills(
                `categories.${category.id}.description`,
              );

              return (
                <div
                  key={category.id}
                  className="rounded-xl border border-white/10 bg-background/40 backdrop-blur-md p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] group"
                >
                  <h3 className="text-xl font-bold tracking-tight mb-2 group-hover:text-accent transition-colors">
                    {title}
                  </h3>
                  <p className="text-sm text-foreground/60 mb-6">
                    {description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-foreground/80 border border-white/10 group-hover:border-accent/20 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
