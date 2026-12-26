import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates } from "@/lib/seo";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.Privacy" });
  const alternates = buildAlternates(locale, "/politique-de-confidentialite");

  return {
    title: t("title"),
    description: t("description"),
    alternates,
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function PolitiqueConfidentialitePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Legal.privacy");
  const formattedDate = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-4xl">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          {t("title")}
        </h1>
        <p className="text-foreground/60">
          {t("lastUpdated")} {formattedDate}
        </p>
      </div>

      <div className="prose prose-invert prose-lg max-w-none text-foreground/80">
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {t("s1Title")}
          </h2>
          <p>{t("s1P1")}</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {t("s2Title")}
          </h2>
          <p>
            <strong>{t("s2Strong")}</strong>
          </p>
          <p>{t("s2P1")}</p>
          <ul>
            <li>
              <strong>{t("s2Li1Strong")}</strong> {t("s2Li1Text")}
            </li>
            <li>
              <strong>{t("s2Li2Strong")}</strong> {t("s2Li2Text")}{" "}
              <code>{t("s2Li2Code")}</code>
              {t("s2Li2TextAfter")}
            </li>
            <li>
              <strong>{t("s2Li3Strong")}</strong> {t("s2Li3Text")}
            </li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {t("s3Title")}
          </h2>
          <p>{t("s3P1")}</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {t("s4Title")}
          </h2>
          <p>{t("s4P1")}</p>
          <ul>
            <li>{t("s4Li1")}</li>
            <li>{t("s4Li2")}</li>
            <li>{t("s4Li3")}</li>
            <li>{t("s4Li4")}</li>
          </ul>
          <p>
            {t("s4P2")}{" "}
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
            {t("s5Title")}
          </h2>
          <p>{t("s5P1")}</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {t("s6Title")}
          </h2>
          <p>
            {t("s6P1")}{" "}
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
