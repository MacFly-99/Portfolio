export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export const skillsData: SkillCategory[] = [
  {
    title: "Frontend",
    description: "Création d'interfaces modernes, réactives et accessibles.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Vue.js",
      "HTML/CSS",
    ],
  },
  {
    title: "Backend",
    description: "Développement d'API robustes, sécurisées et performantes.",
    skills: [
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Python",
      "Redis",
      "REST / GraphQL",
    ],
  },
  {
    title: "Outils & DevOps",
    description: "Gestion du cycle de vie des applications et déploiement.",
    skills: [
      "Git / GitHub",
      "Vercel",
      "Docker",
      "Turbopack",
      "CI/CD",
      "Tests (Jest/Playwright)",
    ],
  },
];
