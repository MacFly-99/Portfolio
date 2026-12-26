import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { projects } from "@/lib/projects";
import { getAbsoluteUrl } from "@/lib/seo";

type ChangeFrequency =
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";

interface SitemapPage {
  path: string;
  changeFrequency: ChangeFrequency;
  priority: number;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: SitemapPage[] = [
    { path: "", changeFrequency: "monthly", priority: 1 },
    { path: "/projets", changeFrequency: "weekly", priority: 0.9 },
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    { path: "/a-propos", changeFrequency: "monthly", priority: 0.8 },
    { path: "/cv", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
    { path: "/mentions-legales", changeFrequency: "yearly", priority: 0.3 },
    {
      path: "/politique-de-confidentialite",
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const projectPages: SitemapPage[] = projects.map((project) => ({
    path: `/projets/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const pages = [...staticPages, ...projectPages];
  const entries: MetadataRoute.Sitemap = [];

  for (const page of pages) {
    const languages: Record<string, string> = {};

    for (const locale of routing.locales) {
      languages[locale] = getAbsoluteUrl(locale, page.path);
    }

    for (const locale of routing.locales) {
      entries.push({
        url: getAbsoluteUrl(locale, page.path),
        lastModified: new Date(),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: { languages },
      });
    }
  }

  return entries;
}
