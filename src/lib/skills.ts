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
      "JavaScript",
      "Tailwind CSS",
      "Bootstrap",
      "SASS / SCSS",
      "HTML/CSS",
      "Responsive Design",
      "Mobile-First",
      "SSR",
      "SSG",
      "CSR",
      "Web Accessibility",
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
      "FastAPI",
      "Django",
      "Java",
      "Spring Boot",
      "MySQL",
      "PostgreSQL",
      "SQLAlchemy",
      "MongoDB",
      "Prisma",
      "Redis",
      "REST API",
    ],
  },
  {
    title: "Outils & DevOps",
    description: "Gestion du cycle de vie des applications et déploiement.",
    skills: [
      "Git / GitHub",
      "Vercel",
      "Render",
      "Neon",
      "TidB",
      "Mongo Compass",
      "Docker",
      "Turbopack",
      "CI/CD",
      "Figma",
    ],
  },
  {
    title: "Concepts & Qualité",
    description:
      "Bonnes pratiques pour des applications performantes et sûres.",
    skills: [
      "SEO",
      "Performance Web (Core Web Vitals)",
      "Tests Unitaires",
      "Tests d'Intégration",
      "Tests End-to-End (Playwright)",
      "Sécurité Web (Security Best Practices)",
      "UI Design",
      "UX Design",
    ],
  },
];
