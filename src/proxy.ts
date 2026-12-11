import { NextRequest, NextResponse } from "next/server";

/**
 * Hash (sha256) de l'attribut style que `next/image` génère avec la prop `fill` :
 *   position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;color:transparent
 * Un nonce ne peut pas couvrir les attributs style, d'où ce hash exact
 * (au lieu d'un 'unsafe-inline' générique). Si une mise à jour de Next change
 * ce style, la console affichera le nouveau hash à remplacer ici.
 */
const NEXT_IMAGE_FILL_STYLE_HASH =
  "sha256-ZDrxqUOB4m/L0JWL/+gS52g1CRH0l/qwMhjTw5Z/Fsc=";

export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isDev = process.env.NODE_ENV === "development";

  const csp = [
    `default-src 'self'`,
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    // Balises <style> : protégées par le nonce ('unsafe-inline' uniquement en dev pour le HMR)
    `style-src 'self' 'nonce-${nonce}'${isDev ? " 'unsafe-inline'" : ""}`,
    // Attributs style="..." : seul le style de next/image (fill) est autorisé en prod
    isDev
      ? `style-src-attr 'unsafe-inline'`
      : `style-src-attr 'unsafe-hashes' '${NEXT_IMAGE_FILL_STYLE_HASH}'`,
    `img-src 'self' blob: data:`,
    `font-src 'self'`,
    `connect-src 'self'`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
    ...(isDev ? [] : [`upgrade-insecure-requests`]),
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|favicon.ico).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
