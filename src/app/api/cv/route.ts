import { renderToStream } from "@react-pdf/renderer";
import { CVDocument } from "@/components/cv/cv-pdf";
import React from "react";

export async function GET() {
  try {
    // Génération du flux PDF côté serveur
    const stream = await renderToStream(React.createElement(CVDocument));

    // Retour du fichier avec les bons headers
    return new Response(stream as unknown as ReadableStream, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="CV_Matteo-Ventura.pdf"',
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch (error) {
    console.error("Erreur lors de la génération du PDF:", error);
    return new Response("Erreur lors de la génération du CV", { status: 500 });
  }
}
