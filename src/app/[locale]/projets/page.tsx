import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import { ProjectCarousel } from "@/components/ui/project-carousel";

export const metadata: Metadata = {
  title: "Mes Projets",
  description:
    "Découvrez mon portfolio de projets. Des applications web modernes, performantes et sécurisées, conçues avec les dernières technologies.",
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      {/* En-tête de la page */}
      <div className="max-w-3xl mb-12 md:mb-16 mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
          Tous mes projets
        </h1>
        <p className="text-lg text-foreground/70 leading-relaxed">
          Une sélection de mes réalisations les plus récentes. Glissez ou
          utilisez les flèches pour découvrir chaque projet en détail.
        </p>
      </div>

      {/* Le Carrousel */}
      <ProjectCarousel projects={projects} />
    </div>
  );
}
