import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "DevFact-Flow",
    slug: "devfact-flow",
    shortDescription:
      "Application SaaS de création de devis, factures et gestion de dépenses.",
    longDescription:
      "J'ai créé cette application SaaS pour aider les entreprises et les particuliers à gérer leur création de devis, factures et gestion de dépenses de manière efficace et intuitive. J'ai utilisé Next.js pour le développement de l'application, TypeScript pour la sécurité du code, Tailwind CSS pour le design responsive et moderne, Prisma pour la gestion de la base de données PostgreSQL, Docker pour la conteneurisation, Resend pour l'envoi d'e-mails transactionnels, Redis pour la mise en cache et Vercel pour le déploiement.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Docker",
      "Resend",
      "Redis",
      "Vercel",
    ],
    liveUrl: "https://devfact-flow.vercel.app",
    githubUrl: "https://github.com/MacFly-99/DevFact-Flow",
    imageUrl: "/devfact-flow.png",
    status: "in-progress",
  },
  {
    id: "2",
    title: "MediStoreGE",
    slug: "medistore-ge",
    shortDescription:
      "Site vitrine pour une entreprise de matériels et d'équipements pour le secteur médical, les centres de santé et l'hôtellerie.",
    longDescription:
      "J'ai créé ce site vitrine pour le directeur d'une entreprise de matériels et d'équipements pour le secteur médical, les centres de santé et l'hôtellerie en Suisse. Le site présente les prestations et services de l'entreprise, ainsi que des informations sur son histoire et sa mission. J'ai utilisé Next.js pour le développement du site, TypeScript pour la sécurité du code, et Tailwind CSS pour le design responsive et moderne.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/MacFly-99/MediStoreGE",
    // imageUrl: "/medistore-ge.png", //
    status: "in-progress",
  },
  {
    id: "3",
    title: "Les Nuances du Plaisir",
    slug: "les-nuances-du-plaisir",
    shortDescription: "Site vitrine pour un sexothérapeute.",
    longDescription:
      "J'ai créé ce site vitrine pour un sexothérapeute. Le site présente les services et compétences du professionnel, ainsi que des informations sur son expérience et sa philosophie. J'ai utilisé Next.js pour le développement du site, TypeScript pour la sécurité du code, et Tailwind CSS pour le design responsive et moderne.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://lesnuancesduplaisir.vercel.app/",
    githubUrl: "https://github.com/MacFly-99/LesNuancesduPlaisir",
    imageUrl: "/les-nuances-du-plaisir.png",
    status: "completed",
  },
  {
    id: "4",
    title: "Car Palace",
    slug: "car-palace",
    shortDescription:
      "Plateforme e-commerce pour l'achat/vente de pièces détachées.",
    longDescription:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "Django",
      "PostgreSQL",
      "Vercel",
    ],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/MacFly-99/Car-Palace",
    // imageUrl: "/car-palace.png", //
    status: "in-progress",
  },
  {
    id: "5",
    title: "Touche Pas au Klaxon",
    slug: "touche-pas-au-klaxon",
    shortDescription: "Application intranet de covoiturage.",
    longDescription:
      "J'ai créé cette application intranet pour gérer le covoiturage au sein d'une entreprise. L'application permet aux employés de proposer et de trouver des trajets, de gérer les réservations et de communiquer sur les annonces. J'ai utilisé PHP pour le développement backend, Bootstrap pour le design frontend, PostgreSQL pour la base de données et Render pour le déploiement.",
    technologies: ["PHP", "Bootstrap", "PostgreSQL", "Render"],
    liveUrl: "https://touche-pas-au-klaxon-s080.onrender.com/",
    githubUrl: "https://github.com/MacFly-99/Touche_Pas_Au_Klaxon",
    imageUrl: "/touche-pas-au-klaxon.png",
    status: "completed",
  },
  {
    id: "6",
    title: "Buns-N-Sugar",
    slug: "buns-n-sugar",
    shortDescription:
      "Chaîne d'applications (style PCS) pour une chaîne de restaurant.",
    longDescription:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
    ],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/MacFly-99/Buns-N-Sugar",
    // imageUrl: "/buns-n-sugar.png",
    status: "in-progress",
  },
];
