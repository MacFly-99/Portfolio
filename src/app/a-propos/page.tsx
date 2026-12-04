import type { Metadata } from "next";
import { headers } from "next/headers";
import { skillsData } from "@/lib/skills";

// SEO spécifique à la page À propos
export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez mon parcours, ma philosophie de développement et les technologies que j'utilise au quotidien pour créer des applications web performantes.",
  openGraph: {
    title: "À propos | [TON_NOM]",
    description: "Découvrez mon parcours et mes compétences techniques.",
  },
};

export default async function AboutPage() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  // JSON-LD pour le SEO : Identité et compétences pour les moteurs de recherche
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "[TON_PRENOM] [TON_NOM]",
    jobTitle: "Développeur Web",
    url: "https://[TON_DOMAINE].com/a-propos",
    sameAs: [
      "https://github.com/[TON_USERNAME_GITHUB]",
      "https://www.linkedin.com/in/[TON_LINKEDIN]", // Optionnel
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
                <span className="text-accent">[TON_PRENOM]</span>
              </h1>

              <div className="prose prose-invert prose-lg text-foreground/80 leading-relaxed space-y-4">
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum.
                </p>
                <p className="font-medium text-foreground">
                  👉{" "}
                  <em>
                    [C&apos;est ici que je raconterai mon parcours, ma passion
                    pour le code, et ce qui me motive au quotidien.]
                  </em>
                </p>
              </div>
            </div>

            {/* Emplacement Photo de Profil (Optionnel) */}
            <div className="w-full md:w-64 shrink-0 flex justify-center md:justify-end">
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden border border-white/10 bg-muted flex items-center justify-center group">
                {/* 
                  👇👇👇 POUR AJOUTER MA PHOTO :
                  1. Placer mon image dans le dossier `public/` (ex: `public/avatar.jpg`)
                  2. Décommenter les lignes ci-dessous (et l'import Image en haut du fichier)
                */}

                {/* <Image src="/avatar.jpg" alt="[TON_NOM]" fill className="object-cover" /> */}

                <span className="text-sm font-mono text-foreground/40 text-center px-4">
                  [Ma photo de profil ici]
                </span>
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
