import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Mail, MapPin, ArrowRight } from "lucide-react";
import { GithubIcon, InstagramIcon } from "@/components/social-icons";
import { buildAlternates } from "@/lib/seo";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata.Contact" });
  const alternates = buildAlternates(locale, "/contact");

  return {
    title: t("title"),
    description: t("description"),
    alternates,
  };
}

const MY_EMAIL = "contact.matteo.devweb@gmail.com";

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("Contact");
  const mailtoLink = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(t("mailtoSubject"))}`;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-5xl">
      <div className="mb-12 md:mb-16 text-center lg:text-start">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          {t("heroTitle")}
        </h1>
        <p className="text-lg text-foreground/70 max-w-2xl">
          {t("heroSubtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Colonne de gauche : Carte de contact bien visible */}
        <div className="flex flex-col justify-center rounded-2xl border-2 border-accent/40 bg-linear-to-br from-accent/10 via-background/60 to-background p-8 md:p-12 relative overflow-hidden shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)] group rtl:bg-linear-to-bl">
          {/* Halo lumineux au survol */}
          <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Icône avec un fond lumineux */}
          <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mb-8 relative z-10 border border-accent/30 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
            <Mail className="w-8 h-8 text-accent drop-shadow-md" />
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mb-4 relative z-10">
            {t("cardTitle")}
          </h2>
          <p className="text-foreground/80 mb-8 relative z-10">
            {t("cardDescription")}
          </p>

          <a
            href={mailtoLink}
            className="inline-flex items-center justify-between w-full bg-accent text-white px-6 py-4 rounded-xl font-semibold text-lg hover:bg-accent/90 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:scale-[1.02] active:scale-95 relative z-10 cursor-pointer"
          >
            <span>{t("cardButton")}</span>
            <ArrowRight className="w-5 h-5 rtl:-scale-x-100" />
          </a>

          <p className="mt-5 text-sm text-center font-medium text-accent/80 relative z-10 tracking-wide">
            {MY_EMAIL}
          </p>
        </div>

        {/* Colonne de droite : Informations et Réseaux */}
        <div className="space-y-6">
          <div className="rounded-xl border border-white/10 bg-background/40 backdrop-blur-md p-6 md:p-8 flex items-start gap-5">
            <div className="p-3 bg-white/5 rounded-lg text-foreground">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold mb-1">{t("locationTitle")}</h3>
              <p className="text-foreground/70">
                {t("locationCity")}
                <br />
                <span className="text-sm text-foreground/50">
                  {t("locationRemote")}
                </span>
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-background/40 backdrop-blur-md p-6 md:p-8">
            <h3 className="text-lg font-bold mb-6">{t("socialTitle")}</h3>
            <div className="flex flex-col gap-3">
              <a
                href="https://github.com/MacFly-99"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="h-5 w-5 text-foreground/70 group-hover:text-foreground transition-colors" />
                  <span className="font-medium">{t("socialGithub")}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-foreground/30 group-hover:text-accent transition-colors -translate-x-2 group-hover:translate-x-0 rtl:translate-x-2 rtl:group-hover:translate-x-0 rtl:-scale-x-100" />
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/matteo.devweb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <InstagramIcon className="h-5 w-5 text-foreground/70 group-hover:text-foreground transition-colors" />
                  <span className="font-medium">{t("socialInstagram")}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-foreground/30 group-hover:text-accent transition-colors -translate-x-2 group-hover:translate-x-0 rtl:translate-x-2 rtl:group-hover:translate-x-0 rtl:-scale-x-100" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
