import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de Confidentialité",
  description:
    "Politique de confidentialité et de protection des données personnelles (RGPD) du portfolio de Matteo Ventura.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-4xl">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Politique de Confidentialité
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
            1. Introduction
          </h2>
          <p>
            La protection de votre vie privée est une priorité. Cette politique
            de confidentialité explique comment Matteo DevWeb traite vos données
            personnelles lorsque vous visitez ce site web, conformément au
            Règlement Général sur la Protection des Données (RGPD).
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            2. Collecte des données
          </h2>
          <p>
            <strong>
              Ce site ne collecte aucune donnée personnelle à votre insu.
            </strong>
          </p>
          <p>
            Il n&apos;y a pas de formulaire de contact, pas de cookies
            publicitaires et pas d&apos;outils de suivi (analytics) intrusifs.
          </p>
          <ul>
            <li>
              <strong>Navigation :</strong> Aucune donnée personnelle
              identifiable n&apos;est enregistrée lors de votre navigation.
            </li>
            <li>
              <strong>Préférence de thème :</strong> Le choix du mode sombre ou
              clair est stocké localement dans votre navigateur (via{" "}
              <code>localStorage</code>) et n&apos;est jamais envoyé à un
              serveur.
            </li>
            <li>
              <strong>Contact :</strong> Si vous choisissez de m&apos;envoyer un
              e-mail via le bouton de contact, vos coordonnées (nom, e-mail) et
              le contenu de votre message seront uniquement utilisés pour vous
              répondre.
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            3. Utilisation des données
          </h2>
          <p>
            Les données que vous pourriez transmettre volontairement par e-mail
            sont strictement confidentielles. Elles ne seront en aucun cas
            vendues, échangées ou transférées à des tiers sans votre
            consentement, sauf si la loi l&apos;exige.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            4. Vos droits (RGPD)
          </h2>
          <p>
            Conformément à la réglementation européenne, vous disposez des
            droits suivants concernant vos données personnelles :
          </p>
          <ul>
            <li>Droit d&apos;accès et de rectification</li>
            <li>Droit à l&apos;effacement (droit à l&apos;oubli)</li>
            <li>Droit à la limitation du traitement</li>
            <li>Droit d&apos;opposition</li>
          </ul>
          <p>
            Pour exercer ces droits, vous pouvez me contacter par e-mail à
            l&apos;adresse suivante :{" "}
            <a
              href="mailto:contact.matteo.devweb@gmail.com"
              className="text-accent hover:underline"
            >
              contact.matteo.devweb@gmail.com
            </a>
            .
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            5. Sécurité
          </h2>
          <p>
            Ce site est conçu avec une approche &quot;Security by Design&quot;.
            Des mesures techniques strictes (protocoles HTTPS, Content Security
            Policy stricte, protection contre les failles XSS) sont mises en
            place pour garantir l&apos;intégrité de votre navigation.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            6. Contact
          </h2>
          <p>
            Pour toute question relative à cette politique de confidentialité,
            vous pouvez me contacter à :{" "}
            <a
              href="mailto:contact.matteo.devweb@gmail.com"
              className="text-accent hover:underline"
            >
              contact.matteo.devweb@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
