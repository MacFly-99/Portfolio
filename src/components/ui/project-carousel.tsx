"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Project } from "@/types";
import { ProjectCard } from "./project-card";

interface ProjectCarouselProps {
  projects: Project[];
}

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const t = useTranslations("Projects");
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  if (!projects || projects.length === 0) return null;

  return (
    <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center">
      <div className="relative w-full overflow-hidden px-4 sm:px-12 py-8">
        <button
          type="button"
          onClick={prevProject}
          className="absolute inset-s-0 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-background/80 backdrop-blur-md border border-white/10 text-foreground hover:bg-accent hover:text-white transition-all shadow-lg cursor-pointer"
          aria-label={t("carousel.previous")}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="rtl:-scale-x-100"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <div
          key={currentIndex}
          className="w-full animate-in fade-in zoom-in-95 duration-500 ease-out fill-mode-both"
        >
          <ProjectCard
            project={projects[currentIndex]}
            detailed={true}
            priority={currentIndex === 0}
          />
        </div>

        <button
          type="button"
          onClick={nextProject}
          className="absolute inset-e-0 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-background/80 backdrop-blur-md border border-white/10 text-foreground hover:bg-accent hover:text-white transition-all shadow-lg cursor-pointer"
          aria-label={t("carousel.next")}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="rtl:-scale-x-100"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-2 mt-4">
        {projects.map((_, index) => (
          <button
            type="button"
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              index === currentIndex
                ? "w-8 bg-accent"
                : "w-2.5 bg-white/20 hover:bg-white/40"
            }`}
            aria-label={t("carousel.goToProject", { index: index + 1 })}
          />
        ))}
      </div>
    </div>
  );
}
