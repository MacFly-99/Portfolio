import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions Légales",
  description:
    "Mentions légales du portfolio de Matteo Ventura. Informations sur l'éditeur, l'hébergeur et la propriété intellectuelle.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-4xl">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Mentions Légales
        </h1>
        <p className="text-foreground/60">
          Dernière mise à jour :{" "}
          {new Date().toLocaleDateString("fr-FR", {
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      <div className="prose prose-invert prose-lg max-w-none text-foreground/80">
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            1. Éditeur du site
          </h2>
          <p>
            Le présent site est un portfolio personnel édité par :<br />
            <strong>Nom :</strong> Matteo Ventura
            <br />
            <strong>Statut :</strong> Freelance / Développeur Web Full Stack
            <br />
            <strong>Adresse :</strong> Annemasse,France
            <br />
            <strong>Email :</strong>{" "}
            <a
              href="mailto:matteo.ventura1999@gmail.com"
              className="text-accent hover:underline"
            >
              matteo.ventura1999@gmail.com
            </a>
            <br />
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            2. Hébergement
          </h2>
          <p>
            Ce site est hébergé par :<br />
            <strong>Hébergeur :</strong> Vercel Inc.
            <br />
            <strong>Adresse :</strong> 440 N Barranca Ave #4133 Covina, CA
            91723, États-Unis
            <br />
            <strong>Site web :</strong>{" "}
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              https://vercel.com
            </a>
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            3. Propriété intellectuelle
          </h2>
          <p>
            L&apos;ensemble de ce site (structure, textes, images, code source,
            logo) est la propriété exclusive de Matteo Ventura, sauf mention
            contraire. Toute reproduction, représentation, modification,
            publication, adaptation de tout ou partie des éléments du site, quel
            que soit le moyen ou le procédé utilisé, est interdite, sauf
            autorisation écrite préalable de l&apos;auteur.
          </p>
          <p>
            Les images d&apos;illustration des projets sont fournies à titre de
            démonstration et restent la propriété de leurs auteurs respectifs.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            4. Limitation de responsabilité
          </h2>
          <p>
            Matteo Ventura s&apos;efforce de fournir sur ce site des
            informations aussi précises et honnêtes que possible. Toutefois, il
            ne pourra être tenu responsable des omissions, des inexactitudes et
            des carences dans la mise à jour, qu&apos;elles soient de son fait
            ou du fait des tiers partenaires qui lui fournissent ces
            informations.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            5. Liens hypertextes
          </h2>
          <p>
            Ce site peut contenir des liens hypertextes vers d&apos;autres
            sites. Matteo Ventura n&apos;exerce aucun contrôle sur ces sites et
            décline toute responsabilité quant à leur contenu ou leurs pratiques
            en matière de protection des données.
          </p>
        </section>
      </div>
    </div>
  );
}
