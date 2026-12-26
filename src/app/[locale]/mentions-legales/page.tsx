import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildAlternates } from "@/lib/seo";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.Legal" });
  const alternates = buildAlternates(locale, "/mentions-legales");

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

export default async function MentionsLegalesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Legal.mentions");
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
          <p>
            {t("s1Intro")}
            <br />
            <strong>{t("nameLabel")}</strong> {t("nameVal")}
            <br />
            <strong>{t("statusLabel")}</strong> {t("statusVal")}
            <br />
            <strong>{t("addressLabel")}</strong> {t("addressVal")}
            <br />
            <strong>{t("emailLabel")}</strong>{" "}
            <a
              href="mailto:matteo.ventura1999@gmail.com"
              className="text-accent hover:underline"
            >
              contact.matteo.devweb@gmail.com
            </a>
            <br />
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {t("s2Title")}
          </h2>
          <p>
            {t("s2Intro")}
            <br />
            <strong>{t("hostLabel")}</strong> {t("hostVal")}
            <br />
            <strong>{t("hostAddressLabel")}</strong> {t("hostAddressVal")}
            <br />
            <strong>{t("websiteLabel")}</strong>{" "}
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
            {t("s3Title")}
          </h2>
          <p>{t("s3P1")}</p>
          <p>{t("s3P2")}</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {t("s4Title")}
          </h2>
          <p>{t("s4P1")}</p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {t("s5Title")}
          </h2>
          <p>{t("s5P1")}</p>
        </section>
      </div>
    </div>
  );
}
