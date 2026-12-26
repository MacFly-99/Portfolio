import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Mail } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/ui/project-card";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.Home" });
  const alternates = buildAlternates(locale, "");

  return {
    title: { absolute: t("title") },
    description: t("description"),
    alternates,
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Home");

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <section className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20 md:mb-28">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-sm font-medium mb-8">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          {t("badge")}
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          {t("greetingPrefix")}
          <span className="text-accent">{t("greetingName")}</span>
        </h1>
        <p className="text-lg md:text-xl text-foreground/70 leading-relaxed mb-10">
          {t("intro")}
        </p>

        {/* BOUTONS */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-accent/90 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:scale-105 active:scale-95 cursor-pointer"
          >
            {t("ctaServices")}
            <ArrowRight className="w-5 h-5 rtl:-scale-x-100" />
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            {t("ctaContact")}
            <Mail className="w-5 h-5 text-foreground/70" />
          </Link>
        </div>
      </section>

      <section id="projets">
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            {t("projectsTitle")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              priority={index === 0}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
