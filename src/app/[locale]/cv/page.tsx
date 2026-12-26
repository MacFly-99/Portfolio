import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Download, Mail, MapPin, Briefcase, GraduationCap } from "lucide-react";
import { GithubIcon, InstagramIcon } from "@/components/social-icons";
import { skillsData } from "@/lib/skills";
import { buildAlternates } from "@/lib/seo";

interface Props {
  params: Promise<{ locale: string }>;
}

interface CvEntry {
  role: string;
  company: string;
  date: string;
  bullets: string[];
}

interface CvLang {
  name: string;
  level: string;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.CV" });
  const alternates = buildAlternates(locale, "/cv");

  return {
    title: t("title"),
    description: t("description"),
    alternates,
  };
}

export default async function CVPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("CV");
  const allSkills = skillsData.flatMap((category) => category.skills);

  const exp = t.raw("exp") as CvEntry[];
  const proj = t.raw("proj") as CvEntry[];
  const langs = t.raw("langs") as Record<string, CvLang>;
  const edu = t.raw("edu") as { degree: string; school: string; date: string };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-5xl">
      {/* En-tête avec bouton de téléchargement */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            {t("title")}
          </h1>
          <p className="text-lg text-foreground/70">{t("subtitle")}</p>
        </div>

        <a
          href={`/api/cv?locale=${locale}`}
          download
          className="shrink-0 inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-xl font-semibold hover:bg-accent/90 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Download size={20} />
          {t("downloadPdf")}
        </a>
      </div>

      {/* Rendu visuel du CV (Style document) */}
      <div className="rounded-2xl border border-white/10 bg-background/60 backdrop-blur-md overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {/* Colonne de gauche (Infos & Skills) */}
          <div className="bg-white/5 p-8 border-b md:border-b-0 md:border-e border-white/10">
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-foreground mb-1">
                Matteo
              </h2>
              <h2 className="text-3xl font-bold text-foreground mb-3">
                DevWeb
              </h2>
              <p className="text-accent font-semibold text-lg">{t("role")}</p>
            </div>

            <div className="space-y-4 mb-10">
              <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/50 border-b border-white/10 pb-2">
                {t("contactTitle")}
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
                <span>{t("location")}</span>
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
                {t("skillsTitle")}
              </h3>
              <div className="flex flex-wrap gap-2">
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
                {t("languagesTitle")}
              </h3>
              <ul className="space-y-2 text-sm text-foreground/80">
                {Object.values(langs).map((lang) => (
                  <li key={lang.name} className="flex justify-between">
                    <span>{lang.name}</span>{" "}
                    <span className="text-foreground/50">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Colonne de droite (Expériences & Formations) */}
          <div className="md:col-span-2 p-8 md:p-12 space-y-16">
            {/* Profil */}
            <section>
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Briefcase size={20} className="text-accent" />
                {t("profileTitle")}
              </h3>
              <p className="text-foreground/70 leading-relaxed">
                {t("profileText")}
              </p>
            </section>

            {/* Expériences */}
            <section>
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Briefcase size={20} className="text-accent" />
                {t("experienceTitle")}
              </h3>

              <div className="space-y-10">
                {exp.map((item, idx) => (
                  <div
                    key={idx}
                    className="relative ps-6 before:absolute before:inset-s-0 before:top-2 before:bottom-0 before:w-px before:bg-white/10"
                  >
                    <div className="absolute inset-s-0 top-2 w-2 h-2 rounded-full bg-accent translate-x-[3.5px] rtl:translate-x-[-3.5px]"></div>
                    <h4 className="text-lg font-bold text-foreground">
                      {item.role}
                    </h4>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                      <span className="text-accent font-medium">
                        {item.company}
                      </span>
                      <span className="shrink-0 text-xs text-foreground/50 bg-white/5 px-2 py-1 rounded-md border border-white/5 w-fit">
                        {item.date}
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-sm text-foreground/70 space-y-1.5">
                      {item.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projets */}
            <section>
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Briefcase size={20} className="text-accent" />
                {t("projectsTitle")}
              </h3>

              <div className="space-y-10">
                {proj.map((item, idx) => (
                  <div
                    key={idx}
                    className="relative ps-6 before:absolute before:inset-s-0 before:top-2 before:bottom-0 before:w-px before:bg-white/10"
                  >
                    <div className="absolute inset-s-0 top-2 w-2 h-2 rounded-full bg-accent translate-x-[3.5px] rtl:translate-x-[-3.5px]"></div>
                    <h4 className="text-lg font-bold text-foreground">
                      {item.role}
                    </h4>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                      <span className="text-accent font-medium">
                        {item.company}
                      </span>
                      <span className="shrink-0 text-xs text-foreground/50 bg-white/5 px-2 py-1 rounded-md border border-white/5 w-fit">
                        {item.date}
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-sm text-foreground/70 space-y-1.5">
                      {item.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Formations */}
            <section>
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <GraduationCap size={20} className="text-accent" />
                {t("educationTitle")}
              </h3>

              <div className="space-y-8">
                <div className="relative ps-6 before:absolute before:inset-s-0 before:top-2 before:bottom-0 before:w-px before:bg-white/10">
                  <div className="absolute inset-s-0 top-2 w-2 h-2 rounded-full bg-white/30 translate-x-[3.5px] rtl:translate-x-[-3.5px]"></div>
                  <h4 className="text-lg font-bold text-foreground">
                    {edu.degree}
                  </h4>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1 gap-2">
                    <span className="text-foreground/80 font-medium">
                      {edu.school}
                    </span>
                    <span className="text-sm text-foreground/50 bg-white/5 px-2 py-1 rounded-md border border-white/5 w-fit">
                      {edu.date}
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
