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
      "JavaScript",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Bootstrap",
      "SASS",
      "Scss",
      "HTML/CSS",
    ],
  },
  {
    title: "Backend",
    description: "Développement d'API robustes, sécurisées et performantes.",
    skills: [
      "Node.js",
      "Express.js",
      "PHP",
      "Symfony",
      "Python",
      "Flask",
      "Django",
      "Java",
      "Spring Boot",
      "MySQL",
      "PostgreSQL",
      "Prisma",
      "Redis",
    ],
  },
  {
    title: "Outils & DevOps",
    description: "Gestion du cycle de vie des applications et déploiement.",
    skills: [
      "Git / GitHub",
      "Vercel",
      "Render",
      "Docker",
      "Turbopack",
      "CI/CD",
      "Tests (Playwright/Postman)",
    ],
  },
];
