import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { headers } from "next/headers";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { projects } from "@/lib/projects";
import { buildAlternates } from "@/lib/seo";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const t = await getTranslations({ locale, namespace: "Projects" });
  const tMeta = await getTranslations({
    locale,
    namespace: "Metadata.ProjectDetail",
  });

  if (!project) {
    return { title: tMeta("notFoundTitle") };
  }

  const title = t(`items.${slug}.title`);
  const shortDescription = t(`items.${slug}.shortDescription`);
  const alternates = buildAlternates(locale, `/projets/${slug}`);

  return {
    title,
    description: shortDescription,
    alternates,
    openGraph: {
      title,
      description: shortDescription,
      url: alternates.canonical,
      images: project.imageUrl ? [{ url: project.imageUrl }] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = projects.find((p) => p.slug === slug);
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const t = await getTranslations("Projects");

  if (!project) {
    notFound();
  }

  const title = t(`items.${slug}.title`);
  const shortDescription = t(`items.${slug}.shortDescription`);
  const longDescription = t(`items.${slug}.longDescription`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: title,
    description: longDescription || shortDescription,
    applicationCategory: "WebApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 max-w-4xl">
        <Link
          href="/projets"
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground/60 hover:text-accent transition-colors mb-8 cursor-pointer"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="rtl:-scale-x-100"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          {t("detail.backToProjects")}
        </Link>

        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              {title}
            </h1>
            {project.status === "in-progress" && (
              <span className="rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent border border-accent/20">
                {t("detail.inProgress")}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-white/5 px-2.5 py-1 text-sm font-medium text-foreground/80 border border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent text-white px-5 py-2.5 rounded-lg font-medium hover:bg-accent/90 transition-colors cursor-pointer"
              >
                {t("detail.viewLive")}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="rtl:-scale-x-100"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-foreground px-5 py-2.5 rounded-lg font-medium hover:bg-white/10 transition-colors cursor-pointer"
              >
                {t("detail.sourceCode")}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
            )}
          </div>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted border border-white/10 mb-12">
          {project.imageUrl ? (
            <Image
              src={project.imageUrl}
              alt={t("card.previewAlt", { title })}
              fill
              preload
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center animate-pulse bg-white/5">
              <div className="flex flex-col items-center gap-3 opacity-30">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
                <span className="text-sm font-mono tracking-wider">
                  {t("detail.loadingPreview")}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="prose prose-invert prose-lg max-w-none text-foreground/80 leading-relaxed">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {t("detail.aboutProject")}
          </h2>
          <p>{longDescription || shortDescription}</p>
        </div>
      </div>
    </>
  );
}
