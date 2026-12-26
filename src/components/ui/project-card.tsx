import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  detailed?: boolean;
  priority?: boolean;
}

export function ProjectCard({
  project,
  detailed = false,
  priority = false,
}: ProjectCardProps) {
  const t = useTranslations("Projects");
  const translatedTitle = t(`items.${project.slug}.title`);
  const shortDescription = t(`items.${project.slug}.shortDescription`);
  const longDescription = t(`items.${project.slug}.longDescription`);

  return (
    <div className="group relative flex flex-col h-full rounded-xl border border-white/10 bg-background/40 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]">
      <Link
        href={`/projets/${project.slug}`}
        className="absolute inset-0 z-10"
        aria-label={t("card.viewDetailsAria", { title: translatedTitle })}
      />

      {/* ESPACE IMAGE */}
      <div className="relative aspect-video w-full overflow-hidden bg-muted border-b border-white/5">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={t("card.previewAlt", { title: translatedTitle })}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            preload={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center animate-pulse bg-white/5">
            <div className="flex flex-col items-center gap-3 opacity-30">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
              <span className="text-xs font-mono tracking-wider">
                {t("card.imageComingSoon")}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="text-xl font-bold tracking-tight group-hover:text-accent transition-colors">
            {translatedTitle}
          </h3>
          {project.status === "in-progress" && (
            <span className="shrink-0 rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent border border-accent/20">
              {t("card.inProgress")}
            </span>
          )}
        </div>

        <p
          className={`text-sm text-foreground/70 mb-5 flex-1 ${
            detailed ? "" : "line-clamp-3"
          }`}
        >
          {detailed ? longDescription || shortDescription : shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-white/5 px-2 py-1 text-xs font-medium text-foreground/80 border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
          <span className="text-sm font-medium text-accent group-hover:underline flex items-center gap-1">
            {t("card.details")}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="rtl:-scale-x-100"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-20 flex items-center gap-1.5 text-xs font-semibold text-foreground/80 hover:text-white bg-white/5 hover:bg-accent px-3 py-1.5 rounded-md transition-colors border border-white/10 hover:border-accent cursor-pointer"
            >
              {t("card.liveSite")}
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="rtl:-scale-x-100"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
