import fs from "node:fs";
import path from "node:path";
import { Font } from "@react-pdf/renderer";

export interface CvFontConfig {
  regular: string;
  bold: string;
  isRtl: boolean;
}

interface FontDefinition {
  family: string;
  regular: string;
  bold: string;
}

const LOCALE_FONTS: Record<string, FontDefinition> = {
  ar: {
    family: "NotoArabic",
    regular: "NotoSansArabic-Regular.ttf",
    bold: "NotoSansArabic-Bold.ttf",
  },
  zh: {
    family: "NotoSC",
    regular: "NotoSansSC-Regular.ttf",
    bold: "NotoSansSC-Bold.ttf",
  },
  ja: {
    family: "NotoJP",
    regular: "NotoSansJP-Regular.ttf",
    bold: "NotoSansJP-Bold.ttf",
  },
  ko: {
    family: "NotoKR",
    regular: "NotoSansKR-Regular.ttf",
    bold: "NotoSansKR-Bold.ttf",
  },
  th: {
    family: "NotoThai",
    regular: "NotoSansThai-Regular.ttf",
    bold: "NotoSansThai-Bold.ttf",
  },
};

const registeredFamilies = new Set<string>();

export function getCvFontConfig(locale: string): CvFontConfig {
  const isRtl = locale === "ar";
  const def = LOCALE_FONTS[locale];

  if (!def) {
    return { regular: "Helvetica", bold: "Helvetica-Bold", isRtl };
  }

  const fontsDir = path.join(process.cwd(), "public", "fonts");
  const regularPath = path.join(fontsDir, def.regular);
  const boldPath = path.join(fontsDir, def.bold);

  if (!fs.existsSync(regularPath)) {
    return { regular: "Helvetica", bold: "Helvetica-Bold", isRtl };
  }

  if (!registeredFamilies.has(def.family)) {
    const boldSrc = fs.existsSync(boldPath) ? boldPath : regularPath;

    Font.register({
      family: def.family,
      fonts: [
        { src: regularPath, fontWeight: "normal" },
        { src: boldSrc, fontWeight: "bold" },
      ],
    });

    registeredFamilies.add(def.family);
  }

  return {
    regular: def.family,
    bold: def.family,
    isRtl,
  };
}
