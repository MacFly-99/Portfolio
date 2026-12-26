import { renderToStream, type DocumentProps } from "@react-pdf/renderer";
import React, { type ReactElement } from "react";
import { CVDocument, type CvMessages } from "@/components/cv/cv-pdf";
import { skillsData } from "@/lib/skills";
import { routing, defaultLocale, type Locale } from "@/i18n/routing";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const requested = searchParams.get("locale");

    const locale: Locale = routing.locales.includes(requested as Locale)
      ? (requested as Locale)
      : defaultLocale;

    const cvModule = await import(`../../../messages/cv/${locale}.json`);
    const messages = cvModule.default.CV as CvMessages;
    const skills = skillsData.flatMap((category) => category.skills);

    const stream = await renderToStream(
      React.createElement(CVDocument, {
        locale,
        messages,
        skills,
      }) as ReactElement<DocumentProps>,
    );

    return new Response(stream as unknown as ReadableStream, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="CV_Matteo-Ventura_${locale}.pdf"`,
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch (error) {
    console.error("Erreur lors de la génération du PDF:", error);
    return new Response("Erreur lors de la génération du CV", { status: 500 });
  }
}
