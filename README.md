# Portfolio - Matteo DevWeb

[![Next.js](https://img.shields.io/badge/Next.js-16.5-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License: All Rights Reserved](https://img.shields.io/badge/License-All_Rights_Reserved-red.svg?style=for-the-badge)](#-licence)

Bienvenue sur le dépôt de mon portfolio personnel. Ce projet est une vitrine de mon parcours, de mes compétences et de mes réalisations en tant que développeur web full stack. Il a été conçu avec une attention particulière portée à la **performance**, la **sécurité** et le **SEO**.

## 📑 Sommaire

- [Démo en ligne](#-démo-en-ligne)
- [Fonctionnalités clés](#-fonctionnalités-clés)
- [Stack technique](#️-stack-technique)
- [Architecture du projet](#-architecture-du-projet)
- [Installation en local](#-installation-en-local)
- [Note sur la sécurité](#-note-sur-la-sécurité)
- [Licence](#-licence)

## 🚀 Démo en ligne

Le site est actuellement déployé et accessible à l'adresse suivante : **[https://portfolio-matteo-devweb.vercel.app/](https://portfolio.matteo.devweb.vercel.app/)**

## ✨ Fonctionnalités clés

- **Design sur mesure** : background animé en CSS (grille et halos bleus), interface 100 % responsive et mode sombre natif.
- **SEO ultra-optimisé** : métadonnées dynamiques, OpenGraph, Twitter Cards, JSON-LD (Schema.org), génération automatique du `sitemap.xml` et du `robots.txt`.
- **Sécurité maximale** :
  - Content Security Policy (CSP) stricte avec génération de `nonce` dynamique via `proxy.ts`.
  - En-têtes de sécurité (HSTS, X-Frame-Options, X-Content-Type-Options, etc.).
  - Aucun formulaire de contact vulnérable (utilisation d'un lien `mailto:` sécurisé).
- **Pages Services & Projets** : présentation détaillée des prestations (Site Vitrine, MVP, TMA) et portfolio interactif avec carrousel.
- **CV interactif & synchronisé** : une page web listant mon parcours et un CV téléchargeable, généré dynamiquement au format PDF via `@react-pdf/renderer`. Les compétences sont synchronisées à partir d'une source de vérité unique (`skills.ts`).
- **Performance** : optimisation du LCP (Largest Contentful Paint), chargement différé des images et optimisation des imports de packages.

## 🛠️ Stack technique

| Catégorie                   | Technologie                                    |
| :-------------------------- | :--------------------------------------------- |
| **Framework**               | [Next.js 16](https://nextjs.org/) (App Router) |
| **Langage**                 | TypeScript                                     |
| **UI & Styling**            | Tailwind CSS v4, React 19                      |
| **Gestion du thème**        | `next-themes` (dark par défaut)                |
| **Génération PDF**          | `@react-pdf/renderer`                          |
| **Déploiement**             | [Vercel](https://vercel.com/)                  |
| **Gestionnaire de paquets** | `pnpm`                                         |

## 📁 Architecture du projet

```text
├── public/                  # Assets statiques
│   ├── images/              # Images des projets et OpenGraph
│   ├── favicon.ico          # Favicons et manifestes
│   └── logo-matteo-devweb.webp
├── src/
│   ├── app/                 # Routes et pages (App Router)
│   │   ├── a-propos/        # Page de présentation et compétences
│   │   ├── api/             # Routes API (génération PDF)
│   │   ├── contact/         # Page de contact sécurisée
│   │   ├── cv/              # Page CV interactive
│   │   ├── projets/         # Liste et détails des projets
│   │   ├── services/        # Page des prestations et offres
│   │   ├── layout.tsx       # Layout racine (SEO, Header, Footer)
│   │   └── page.tsx         # Page d'accueil
│   ├── components/          # Composants React réutilisables (UI, Layout)
│   ├── lib/                 # Données statiques (projets, compétences)
│   └── types/               # Définitions TypeScript
├── proxy.ts                 # Middleware de sécurité (CSP et nonces)
├── next.config.ts           # Configuration Next.js
├── LICENSE                  # Licence propriétaire (Tous droits réservés)
└── THIRD-PARTY-LICENSES.md  # Licences des dépendances open-source
```

## 💻 Installation en local

### Prérequis

- [Node.js](https://nodejs.org/) version 20.9 ou supérieure
- [pnpm](https://pnpm.io/) installé globalement

### Étapes

1. Clonez le dépôt :

   ```bash
   git clone https://github.com/MacFly-99/Portfolio.git
   ```

2. Accédez au dossier :

   ```bash
   cd Portfolio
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

## 🔒 Note sur la sécurité

Le fichier `proxy.ts`, à la racine du sous-dossier `app`, dans le dossier `src`, est responsable de l'injection de la politique de sécurité du contenu (CSP). Il génère un `nonce` cryptographique unique pour chaque requête, garantissant que seuls les scripts légitimes s'exécutent sur le site. Cela prévient efficacement les attaques par injection de code (XSS).

## 📄 Licence

Ce projet est un projet **propriétaire**. Tous droits réservés.

Copyright (c) 2026 Matteo DevWeb.

Il est strictement interdit de copier, modifier, distribuer ou utiliser ce code sans autorisation écrite préalable. Pour plus de détails, veuillez consulter le fichier [LICENSE](./LICENSE).

Les bibliothèques tierces utilisées dans ce projet sont soumises à leurs propres licences (MIT, Apache 2.0, etc.). Pour plus de détails, veuillez consulter le fichier [THIRD-PARTY-LICENSES.md](./THIRD-PARTY-LICENSES.md).
