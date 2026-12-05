# Portfolio - Matteo Ventura

[![Next.js](https://img.shields.io/badge/Next.js-16.5-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

Bienvenue sur le dépôt de mon portfolio personnel. Ce projet est une vitrine de mon parcours, de mes compétences et de mes réalisations en tant que développeur web full stack. Il a été conçu avec une attention particulière portée à la **performance**, la **sécurité** et le **SEO**.

## 🚀 Démo en ligne

Le site est actuellement déployé et accessible à l'adresse suivante : **[https://matteo-ventura-portfolio.vercel.app/](https://matteo-ventura-portfolio.vercel.app/)**

## ✨ Fonctionnalités Clés

- **Design sur mesure** : Background animé en CSS (grille et halos bleus), interface 100% responsive et mode sombre natif.
- **SEO Ultra-optimisé** : Métadonnées dynamiques, OpenGraph, Twitter Cards, JSON-LD (Schema.org), génération automatique du `sitemap.xml` et `robots.txt`.
- **Sécurité Maximale** :
  - Content Security Policy (CSP) stricte avec génération de `nonce` dynamique via `proxy.ts`.
  - En-têtes de sécurité (HSTS, X-Frame-Options, X-Content-Type-Options, etc.).
  - Aucun formulaire de contact vulnérable (utilisation d'un lien `mailto:` sécurisé).
- **CV Interactif** : Une page web listant mon parcours et la possibilité de télécharger un CV généré dynamiquement au format PDF via `@react-pdf/renderer`.
- **Performance** : Optimisation du LCP (Largest Contentful Paint), chargement différé des images et optimisation des imports de packages.

## 🛠️ Stack Technique

| Catégorie                   | Technologie                                    |
| :-------------------------- | :--------------------------------------------- |
| **Framework**               | [Next.js 16](https://nextjs.org/) (App Router) |
| **Langage**                 | TypeScript                                     |
| **UI & Styling**            | Tailwind CSS v4, React 19                      |
| **Gestion du thème**        | `next-themes` (Dark par défaut)                |
| **Génération PDF**          | `@react-pdf/renderer`                          |
| **Déploiement**             | [Vercel](https://vercel.com/)                  |
| **Gestionnaire de paquets** | `pnpm`                                         |

## 📁 Architecture du Projet

```text
├── public/                  # Images des projets, CV, favicon, etc.
├── src/
│   ├── app/                 # Routes et pages (App Router)
│   │   ├── a-propos/        # Page de présentation et compétences
│   │   ├── api/             # Routes API (Génération PDF)
│   │   ├── contact/         # Page de contact sécurisée
│   │   ├── cv/              # Page CV interactive
│   │   ├── projets/         # Liste et détails des projets
│   │   ├── layout.tsx       # Layout racine (SEO, Header, Footer)
│   │   └── page.tsx         # Page d'accueil
│   ├── components/          # Composants React réutilisables (UI, Layout)
│   ├── lib/                 # Données statiques (projets, compétences)
│   └── types/               # Définitions TypeScript
├── proxy.ts                 # Middleware de sécurité (CSP et nonces)
└── next.config.ts           # Configuration Next.js
```

## 💻 Installation en Local

### Prérequis

- Node.js (version 20.9 ou supérieure)
- pnpm installé globalement

### Étapes

1. Clonez le dépôt :

   ```bash
   git clone https://github.com/MacFly-99/Portfolio.git
   ```

2. Accédez au dossier :

   ```bash
   cd portfolio
   ```

3. Installez les dépendances :

   ```bash
   pnpm install
   ```

4. Lancez le serveur de développement (avec Turbopack) :

   ```bash
   pnpm dev
   ```

5. Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🔒 Note sur la Sécurité

Le fichier `proxy.ts` à la racine du projet est responsable de l'injection de la politique de sécurité du contenu (CSP). Il génère un nonce cryptographique unique pour chaque requête, garantissant que seuls les scripts légitimes s'exécutent sur le site. Cela prévient efficacement les attaques par injection de code (XSS).

## 📄 Licence

Ce projet est sous licence MIT.

Copyright (c) 2026 Matteo Ventura
