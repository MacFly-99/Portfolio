import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "Projet Alpha",
    slug: "projet-alpha",
    shortDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/projet-alpha",
    imageUrl: "/images/project-alpha.png",
    status: "completed",
  },
  {
    id: "2",
    title: "Projet Beta",
    slug: "projet-beta",
    shortDescription:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    technologies: ["React", "Node.js", "PostgreSQL"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/projet-beta",
    imageUrl: "/images/project-beta.png",
    status: "completed",
  },
  {
    id: "3",
    title: "Projet Gamma",
    slug: "projet-gamma",
    shortDescription:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    technologies: ["Vue.js", "Firebase", "SCSS"],
    liveUrl: "https://example.com",
    imageUrl: "/images/project-gamma.png",
    status: "completed",
  },
  {
    id: "4",
    title: "Projet Delta",
    slug: "projet-delta",
    shortDescription:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    technologies: ["Next.js", "Prisma", "Stripe"],
    githubUrl: "https://github.com/example/projet-delta",
    imageUrl: "/images/project-delta.png",
    status: "completed",
  },
  {
    id: "5",
    title: "Projet Epsilon",
    slug: "projet-epsilon",
    shortDescription:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    technologies: ["Python", "Django", "React"],
    liveUrl: "https://example.com",
    imageUrl: "/images/project-epsilon.png",
    status: "completed",
  },
  {
    id: "6",
    title: "Projet Zeta",
    slug: "projet-zeta",
    shortDescription:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
    technologies: ["Next.js", "Tailwind", "Resend"],
    status: "in-progress",
    imageUrl: "/images/project-zeta.png",
  },
];
