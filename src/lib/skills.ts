export type SkillCategoryId = "frontend" | "backend" | "tools" | "concepts";

export interface SkillCategory {
  id: SkillCategoryId;
  skills: string[];
}

export const skillsData: SkillCategory[] = [
  {
    id: "frontend",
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
    id: "backend",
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
    id: "tools",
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
    id: "concepts",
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
