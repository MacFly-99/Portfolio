import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "DevFact-Flow",
    slug: "devfact-flow",
    shortDescription:
      "Application SaaS de création de devis, factures et gestion de dépenses.",
    longDescription:
      "J'ai créé cette application SaaS pour aider les entreprises et les particuliers à gérer leur création de devis, factures et gestion de dépenses de manière efficace et intuitive. J'ai utilisé Next.js pour le développement de l'application, TypeScript pour la sécurité du code, Tailwind CSS pour le design responsive et moderne, Prisma pour la gestion de la base de données PostgreSQL, Docker pour la conteneurisation, Redis pour la mise en cache et Vercel pour le déploiement.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "Docker",
      "Redis",
      "Vercel",
    ],
    liveUrl: "https://devfact-flow.vercel.app",
    githubUrl: "https://github.com/MacFly-99/DevFact-Flow",
    imageUrl: "/images/devfact-flow.webp",
    status: "completed",
  },
  {
    id: "2",
    title: "Car Palace",
    slug: "car-palace",
    shortDescription:
      "Plateforme e-commerce pour l'achat/vente de pièces détachées automobiles.",
    longDescription:
      "J'ai créé cette plateforme e-commerce d'achat et de revente de pièces détachées automobiles entre particuliers afin de simplifier et fluidifier les transactions sur ce type de marché. J'ai construit cette application en anticipant les défis liés à une forte charge de trafic ou à d'éventuelles cyberattaques. Pour le frontend, j'ai utilisé Next.js avec TypeScript pour garantir un code robuste et sécurisé, et Tailwind CSS pour un design responsive et moderne. Côté backend, Python a été choisi pour la gestion des rôles, FastAPI pour sa flexibilité et la fluidité des échanges client-serveur, et SQLAlchemy pour assurer une sécurité et une intégrité optimales des données.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "SQLAlchemy",
    ],
    liveUrl: "https:/example.com",
    githubUrl: "https://github.com/MacFly-99/Car-Palace",
    // imageUrl: "/images/car-palace.webp",
    status: "in-progress",
  },
  {
    id: "3",
    title: "Flyer DevWeb",
    slug: "flyer-devweb",
    shortDescription:
      "Un simple flyer de prestation et services réalisé entièrement en codage avec une approche mobile-first.",
    longDescription:
      "J'ai créé ce flyer pour avoir comme une carte de visite virtuelle qui serait facilement exportable et partageable tant sur ordinateur que sur téléphone ou tablette. J'ai décidé pour ce projet d'avoir une approche pensée en premier pour les téléphones et plus précisément les réseaux sociaux. Le flyer présente les prestations et services proposés, ainsi que des moyens de contact ou encore des horaires. J'ai utilisé Next.js pour le développement du site, TypeScript pour la sécurité du code, et Tailwind CSS pour le design responsive et moderne.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://flyer-dev-web.vercel.app/",
    githubUrl: "https://github.com/MacFly-99/Flyer-DevWeb",
    imageUrl: "/images/flyer-devweb.webp",
    status: "completed",
  },
  {
    id: "4",
    title: "L'Association Claie des Sens",
    slug: "l-association-claie-des-sens",
    shortDescription:
      "Site vitrine pour une association d'accompagnements et de bien-être physique et spirituel.",
    longDescription:
      "J'ai créé ce site vitrine pour une association qui accompagne des personnes de tout âge et de tout horizon à aller mieux dans leur corps et leur esprit. Le site présente l'histoire de l'association, accompagné de quelques mots de la présidente concernant les missions, les buts et les engagements de l'association. Ce site présente également la possibilité d'adhérer à l'association, et de participer à des ateliers, soins et évènements associatifs. J'ai utilisé Next.js pour le développement du site, TypeScript pour la sécurité du code, et Tailwind CSS pour le design responsive et moderne.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://www.claiedessens.com/",
    githubUrl: "https://github.com/MacFly-99/Claie-des-Sens",
    imageUrl: "/images/claie-des-sens.webp",
    status: "completed",
  },
  {
    id: "5",
    title: "Les Nuances du Plaisir",
    slug: "les-nuances-du-plaisir",
    shortDescription: "Site vitrine pour un sexothérapeute.",
    longDescription:
      "J'ai créé ce site vitrine pour un sexothérapeute. Le site présente les services et compétences du professionnel, ainsi que des informations sur son expérience et sa philosophie. J'ai utilisé Next.js pour le développement du site, TypeScript pour la sécurité du code, et Tailwind CSS pour le design responsive et moderne.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://lesnuancesduplaisir.vercel.app/",
    githubUrl: "https://github.com/MacFly-99/LesNuancesduPlaisir",
    imageUrl: "/images/les-nuances-du-plaisir.webp",
    status: "completed",
  },
  {
    id: "6",
    title: "Touche Pas au Klaxon",
    slug: "touche-pas-au-klaxon",
    shortDescription: "Application intranet de covoiturage.",
    longDescription:
      "J'ai créé cette application intranet pour gérer le covoiturage au sein d'une entreprise. L'application permet aux employés de proposer et de trouver des trajets, de gérer les réservations et de communiquer sur les annonces. J'ai utilisé PHP pour le développement backend, Bootstrap pour le design frontend, PostgreSQL pour la base de données et Render pour le déploiement.",
    technologies: ["PHP", "Bootstrap", "SCSS", "PostgreSQL", "Render", "TidB"],
    liveUrl: "https://touche-pas-au-klaxon-s080.onrender.com/",
    githubUrl: "https://github.com/MacFly-99/Touche_Pas_Au_Klaxon",
    imageUrl: "/images/touche-pas-au-klaxon.webp",
    status: "completed",
  },
  /*{
    id: "7",
    title: "MediStore-GE",
    slug: "medistore-ge",
    shortDescription: "Site vitrine pour une entreprise individuelle de matériels et d'équipements pour différents secteurs.",
    longDescription:
      "J'ai créé ce site vitrine à la demande du directeur d'une entreprise fournissant du matériel et de l'équipement pour les secteurs du médical, des centres de beauté, de l'hôtellerie et de la restauration. J'ai utilisé Next.js pour le développement du site, TypeScript pour la sécurité du code, et Tailwind CSS pour le design responsive et moderne.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/MacFly-99/MediStoreGE",
    imageUrl: "/images/medistore-ge.webp",
    status: "completed",
  },

  {
    id: "8",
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
    imageUrl: "/images/buns-n-sugar.webp",
    status: "in-progress",
  },
];*/
];
