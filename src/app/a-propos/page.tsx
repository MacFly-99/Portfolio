import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { skillsData } from "@/lib/skills";

// SEO spécifique à la page À propos
export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez mon parcours, ma philosophie de développement et les technologies que j'utilise au quotidien pour créer des applications web performantes.",
  openGraph: {
    title: "À propos | Matteo Ventura",
    description: "Découvrez mon parcours et mes compétences techniques.",
  },
};

export default async function AboutPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  // JSON-LD pour le SEO : Identité et compétences pour les moteurs de recherche
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Matteo DevWeb",
    jobTitle: "Développeur Web",
    url: "https://matteo-devweb-portfolio.vercel.app/a-propos",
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
                Enchanté, je suis{" "}
                <span className="text-accent">Matteo DevWeb</span>
              </h1>

              <div className="prose prose-invert prose-lg text-foreground/80 leading-relaxed space-y-4">
                <p>
                  Issu de plusieurs formations notamment en logistique, puis
                  dans le commerce de détail et enfin dans la restauration, je
                  me suis reconverti dans le développement web il y a 2 ans
                  environ. L&apos;informatique a toujours été une passion pour
                  moi mais je n&apos;avais jamais eu l&apos;opportunité de
                  m&apos;y consacrer pleinement hors loisir ou passe-temps.
                  Lorsque j&apos;ai décidé de me reconvertir professionnellement
                  car je n&apos;étais jamais vraiment heureux dans les métiers
                  que j&apos;exerçais, j&apos;ai choisi de me tourner vers le
                  développement web. J&apos;ai vécu une véritable renaissance et
                  je peux désormais dire que j&apos;ai trouvé ma voie. J&apos;ai
                  transformé ma passion en un métier en constante évolution dans
                  lequel je m&apos;épanouis.
                </p>
                <p>
                  J&apos;ai encore beaucoup à apprendre et à explorer dans le
                  domaine du développement web mais je me perfectionne de jour
                  en jour car j&apos;aime profondément ce que je fais
                  aujourd&apos;hui et je ne vois actuellement aucun autre
                  secteur professionnel dans lequel je serai aussi heureux
                  d&apos;avancer, de proposer mes services, de partager mes
                  connaissances et d&apos;utiliser mon expérience.
                </p>
                <p className="font-medium text-foreground">
                  👉{" "}
                  <em>
                    C&apos;est avec plaisir que je vous raconte mon parcours, ma
                    passion pour le code, et ce qui me motive au quotidien.
                  </em>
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
                  Voir mon CV
                </Link>
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-foreground px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-foreground/70" />
                  Me contacter
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION COMPÉTENCES */}
        <section>
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Mes Compétences
            </h2>
            <p className="text-foreground/70 text-lg">
              Les technologies et outils que j&apos;utilise pour donner vie à
              des projets web.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {skillsData.map((category) => (
              <div
                key={category.title}
                className="rounded-xl border border-white/10 bg-background/40 backdrop-blur-md p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] group"
              >
                <h3 className="text-xl font-bold tracking-tight mb-2 group-hover:text-accent transition-colors">
                  {category.title}
                </h3>
                <p className="text-sm text-foreground/60 mb-6">
                  {category.description}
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
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
