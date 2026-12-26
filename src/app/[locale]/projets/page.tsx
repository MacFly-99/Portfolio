import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { projects } from "@/lib/projects";
import { ProjectCarousel } from "@/components/ui/project-carousel";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.Projects" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Projects");

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      {/* En-tête de la page */}
      <div className="max-w-3xl mb-12 md:mb-16 mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
          {t("pageTitle")}
        </h1>
        <p className="text-lg text-foreground/70 leading-relaxed">
          {t("pageSubtitle")}
        </p>
      </div>

      {/* Le Carrousel */}
      <ProjectCarousel projects={projects} />
    </div>
  );
}
