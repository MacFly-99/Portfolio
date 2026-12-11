import type { Metadata } from "next";
import Link from "next/link";
import { Download, Mail, MapPin, Briefcase, GraduationCap } from "lucide-react";
import { GithubIcon, InstagramIcon } from "@/components/social-icons";
import { skillsData } from "@/lib/skills";

export const metadata: Metadata = {
  title: "Mon CV",
  description:
    "Consultez mon parcours professionnel, mes expériences et mes formations. Téléchargez mon CV au format PDF.",
};

export default function CVPage() {
  // On aplatit les compétences pour avoir une seule liste
  const allSkills = skillsData.flatMap((category) => category.skills);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-5xl">
      {/* En-tête avec bouton de téléchargement */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Mon CV
          </h1>
          <p className="text-lg text-foreground/70">
            Retrouvez mon parcours détaillé ci-dessous. La version PDF est prête
            à être téléchargée et partagée.
          </p>
        </div>

        <a
          href="/api/cv"
          download
          className="shrink-0 inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-xl font-semibold hover:bg-accent/90 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Download size={20} />
          Télécharger en PDF
        </a>
      </div>

      {/* Rendu visuel du CV (Style document) */}
      <div className="rounded-2xl border border-white/10 bg-background/60 backdrop-blur-md overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {/* Colonne de gauche (Infos & Skills) */}
          <div className="bg-white/5 p-8 border-b md:border-b-0 md:border-r border-white/10">
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-foreground mb-1">
                Matteo
              </h2>
              <h2 className="text-3xl font-bold text-foreground mb-3">
                DevWeb
              </h2>
              <p className="text-accent font-semibold text-lg">
                Développeur Web Full Stack
              </p>
            </div>

            <div className="space-y-4 mb-10">
              <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/50 border-b border-white/10 pb-2">
                Contact
              </h3>
              <div className="flex items-center gap-3 text-sm text-foreground/80">
                <Mail size={16} className="text-accent shrink-0" />
                <Link
                  href="/contact"
                  className="hover:text-accent transition-colors underline decoration-accent/30 underline-offset-4"
                >
                  contact.matteo.devweb@gmail.com
                </Link>
              </div>
              <div className="flex items-center gap-3 text-sm text-foreground/80">
                <MapPin size={16} className="text-accent shrink-0" />
                <span>Annemasse, France</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-foreground/80">
                <GithubIcon className="w-4 h-4 text-accent shrink-0" />
                <a
                  href="https://github.com/MacFly-99"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  github.com/MacFly-99
                </a>
              </div>
              {/* Instagram */}
              <div className="flex items-center gap-3 text-sm text-foreground/80">
                <InstagramIcon className="w-4 h-4 text-accent shrink-0" />
                <a
                  href="https://www.instagram.com/matteo.devweb"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  instagram.com/matteo.devweb
                </a>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/50 border-b border-white/10 pb-2 mb-4">
                Compétences
              </h3>
              <div className="flex flex-wrap gap-2">
                {/* Utilisation de la liste centralisée */}
                {allSkills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-white/10 border border-white/5 px-2.5 py-1 rounded-md text-xs font-medium text-foreground/90"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/50 border-b border-white/10 pb-2 mb-4">
                Langues
              </h3>
              <ul className="space-y-2 text-sm text-foreground/80">
                <li className="flex justify-between">
                  <span>Français</span>{" "}
                  <span className="text-foreground/50">Natif</span>
                </li>
                <li className="flex justify-between">
                  <span>Anglais</span>{" "}
                  <span className="text-foreground/50">Pro</span>
                </li>
                <li className="flex justify-between">
                  <span>Italien</span>{" "}
                  <span className="text-foreground/50">Intermédiaire</span>
                </li>
                <li className="flex justify-between">
                  <span>Thailandais</span>{" "}
                  <span className="text-foreground/50">Basique</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Colonne de droite (Expériences & Formations) */}
          <div className="md:col-span-2 p-8 md:p-12 space-y-16">
            {/* Profil */}
            <section>
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Briefcase size={20} className="text-accent" />
                Profil
              </h3>
              <p className="text-foreground/70 leading-relaxed">
                Développeur passionné avec 2 années d&apos;expérience dans la
                création d&apos;applications web modernes, performantes et
                sécurisées. Particulièrement adepte du développement frontend
                avec React et Next.js, ainsi que du développement backend avec
                PHP/Symfony et Java Spring : je suis capable de gérer un projet
                de A à Z, de la conception de l&apos;architecture à la mise en
                production.
              </p>
            </section>

            {/* Expériences */}
            <section>
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Briefcase size={20} className="text-accent" />
                Expériences Professionnelles
              </h3>

              <div className="space-y-10">
                <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-white/10">
                  <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-accent translate-x-[3.5px]"></div>
                  <h4 className="text-lg font-bold text-foreground">
                    Développeur Web Frontend (Freelance)
                  </h4>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                    <span className="text-accent font-medium">
                      L&apos;Association Claie des Sens - Site vitrine
                    </span>
                    <span className="shrink-0 text-xs text-foreground/50 bg-white/5 px-2 py-1 rounded-md border border-white/5 w-fit">
                      2026
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-foreground/70 space-y-1.5">
                    <li>
                      Développement d&apos;un site web vitrine avec Next.js et
                      Tailwind CSS.
                    </li>
                    <li>
                      Mise en place de la présentation de l&apos;association,
                      des événements et du système d&apos;adhésion.
                    </li>
                    <li>
                      Optimisation des performances (Core Web Vitals) et du SEO
                      local.
                    </li>
                    <li>Design responsive et accessible pour tous les âges.</li>
                  </ul>
                </div>

                <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-white/10">
                  <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-accent translate-x-[3.5px]"></div>
                  <h4 className="text-lg font-bold text-foreground">
                    Développeur Web Frontend (Freelance)
                  </h4>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                    <span className="text-accent font-medium">
                      Les Nuances du Plaisir - Site vitrine
                    </span>
                    <span className="shrink-0 text-xs text-foreground/50 bg-white/5 px-2 py-1 rounded-md border border-white/5 w-fit">
                      2026
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-foreground/70 space-y-1.5">
                    <li>
                      Développement d&apos;un site web vitrine avec Next.js et
                      Tailwind CSS.
                    </li>
                    <li>
                      Mise en avant des services et de la philosophie du
                      professionnel.
                    </li>
                    <li>
                      Optimisation des performances (Core Web Vitals) et du SEO.
                    </li>
                    <li>
                      Mise en place d&apos;une sécurité robuste (RGPD, CSP).
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Projets */}
            <section>
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Briefcase size={20} className="text-accent" />
                Projets Professionnels & Personnels
              </h3>

              <div className="space-y-10">
                <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-white/10">
                  <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-accent translate-x-[3.5px]"></div>
                  <h4 className="text-lg font-bold text-foreground">
                    Développeur Web Full Stack
                  </h4>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                    <span className="text-accent font-medium">
                      DevFact-Flow - Application SaaS (Devis, factures)
                    </span>
                    <span className="shrink-0 text-xs text-foreground/50 bg-white/5 px-2 py-1 rounded-md border border-white/5 w-fit">
                      2026 - Présent
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-foreground/70 space-y-1.5">
                    <li>
                      Développement d&apos;une application SaaS avec Next.js,
                      TypeScript et Prisma.
                    </li>
                    <li>
                      Gestion de base de données PostgreSQL, conteneurisation
                      avec Docker.
                    </li>
                    <li>
                      Intégration de Redis pour la mise en cache et Resend pour
                      les e-mails.
                    </li>
                    <li>
                      Mise en place de tests unitaires, d&apos;intégration et de
                      sécurité robuste.
                    </li>
                  </ul>
                </div>

                <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-white/10">
                  <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-accent translate-x-[3.5px]"></div>
                  <h4 className="text-lg font-bold text-foreground">
                    Développeur Web Full Stack
                  </h4>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                    <span className="text-accent font-medium">
                      Car Palace - Plateforme E-commerce
                    </span>
                    <span className="shrink-0 text-xs text-foreground/50 bg-white/5 px-2 py-1 rounded-md border border-white/5 w-fit">
                      2026
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-foreground/70 space-y-1.5">
                    <li>
                      Développement d&apos;une plateforme e-commerce avec
                      Next.js et Tailwind CSS.
                    </li>
                    <li>
                      Backend Python (FastAPI) pour la flexibilité et la
                      fluidité des échanges.
                    </li>
                    <li>
                      Utilisation de SQLAlchemy pour la sécurité en base de
                      données.
                    </li>
                    <li>
                      Architecture pensée pour la haute charge et la résilience
                      aux cyberattaques.
                    </li>
                  </ul>
                </div>

                <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-white/10">
                  <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-accent translate-x-[3.5px]"></div>
                  <h4 className="text-lg font-bold text-foreground">
                    Développeur Web Backend
                  </h4>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                    <span className="text-accent font-medium">
                      Touche Pas au Klaxon - Application Intranet
                    </span>
                    <span className="shrink-0 text-xs text-foreground/50 bg-white/5 px-2 py-1 rounded-md border border-white/5 w-fit">
                      2026
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-foreground/70 space-y-1.5">
                    <li>
                      Développement d&apos;une application intranet de
                      covoiturage avec PHP.
                    </li>
                    <li>Design frontend avec Bootstrap et SCSS.</li>
                    <li>
                      Gestion de base de données PostgreSQL et déploiement sur
                      Render.
                    </li>
                    <li>Mise en place de tests et de CI/CD.</li>
                  </ul>
                </div>

                <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-white/10">
                  <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-accent translate-x-[3.5px]"></div>
                  <h4 className="text-lg font-bold text-foreground">
                    Développeur Web Frontend
                  </h4>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                    <span className="text-accent font-medium">
                      Flyer DevWeb - Carte de visite virtuelle
                    </span>
                    <span className="shrink-0 text-xs text-foreground/50 bg-white/5 px-2 py-1 rounded-md border border-white/5 w-fit">
                      2026
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-foreground/70 space-y-1.5">
                    <li>
                      Création d&apos;un flyer de prestation codé avec Next.js
                      et Tailwind CSS.
                    </li>
                    <li>
                      Approche &quot;Mobile-First&quot; pensée pour le partage
                      sur les réseaux sociaux.
                    </li>
                    <li>
                      Optimisation pour l&apos;export et le partage facile sur
                      tous les appareils.
                    </li>
                  </ul>
                </div>

                <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-white/10">
                  <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-accent translate-x-[3.5px]"></div>
                  <h4 className="text-lg font-bold text-foreground">
                    Développeur Web Full Stack
                  </h4>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                    <span className="text-accent font-medium">
                      Buns-N-Sugar - Chaîne d&apos;applications
                    </span>
                    <span className="shrink-0 text-xs text-foreground/50 bg-white/5 px-2 py-1 rounded-md border border-white/5 w-fit">
                      En cours
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-sm text-foreground/70 space-y-1.5">
                    <li>
                      Développement d&apos;une chaîne d&apos;applications (style
                      PCS) avec Next.js.
                    </li>
                    <li>
                      Backend Java / Spring Boot et base de données PostgreSQL.
                    </li>
                    <li>
                      Conteneurisation avec Docker pour un déploiement
                      simplifié.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Formations */}
            <section>
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <GraduationCap size={20} className="text-accent" />
                Formations
              </h3>

              <div className="space-y-8">
                <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-white/10">
                  <div className="absolute left-0 top-2 w-2 h-2 rounded-full bg-white/30 translate-x-[3.5px]"></div>
                  <h4 className="text-lg font-bold text-foreground">
                    Licence en Développement Web
                  </h4>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1 gap-2">
                    <span className="text-foreground/80 font-medium">
                      Centre Européen de Formation (CEF)
                    </span>
                    <span className="text-sm text-foreground/50 bg-white/5 px-2 py-1 rounded-md border border-white/5 w-fit">
                      2025 - 2027
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
