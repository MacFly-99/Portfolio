import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/ui/project-card";

export default function Home() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <section className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20 md:mb-28">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-sm font-medium mb-8">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          Disponible pour de nouveaux projets
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Salut, je suis <span className="text-accent">Matteo Ventura</span>
        </h1>
        <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
          Je suis un développeur web full stack passionné qui aime créer des
          expériences, applications et sites web modernes, performants et
          sécurisés.
        </p>
      </section>

      <section id="projets">
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Mes Projets Récents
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
