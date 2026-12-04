import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "Projet Alpha",
    slug: "projet-alpha",
    shortDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    longDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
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
    longDescription:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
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
    longDescription:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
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
    longDescription:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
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
    longDescription:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.",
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
    longDescription:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.",
    technologies: ["Next.js", "Tailwind", "Resend"],
    status: "in-progress",
    imageUrl: "/images/project-zeta.png",
  },
];
