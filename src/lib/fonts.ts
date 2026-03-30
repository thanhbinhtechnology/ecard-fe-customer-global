/**
 * ─── Font Registry ────────────────────────────────────────────────
 *
 * Tất cả Google Fonts dùng trong project khai báo ở đây.
 * Next.js tự download + self-host → không phụ thuộc CDN, load nhanh.
 *
 * Cách dùng trong template component:
 *   import { fonts } from "@/lib/fonts";
 *   <h1 className={fonts.greatVibes.className}>Tên</h1>
 *   // hoặc
 *   <div style={{ fontFamily: fonts.dancingScript.style.fontFamily }}>
 *
 * Cách dùng với Typography:
 *   <Typography font={fonts.dancingScript.style.fontFamily}>
 */

import {
  Manrope,
  Playfair_Display,
  Dancing_Script,
  Great_Vibes,
  Alex_Brush,
  Allura,
  Parisienne,
  Pinyon_Script,
  Cormorant_Garamond,
  Libre_Baskerville,
  Merriweather,
  Open_Sans,
  Roboto,
  Trirong,
  Baloo_Bhai_2,
  Sacramento,
  Tangerine,
  Amatic_SC,
} from "next/font/google";

// ─── UI fonts (dùng cho layout, studio, dashboard) ────────────────

export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

// ─── Heading / Serif (tiêu đề thiệp, tên) ────────────────────────

export const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
});

export const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const merriweather = Merriweather({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  display: "swap",
});

// ─── Script / Handwriting (font viết tay, lịch sự) ───────────────

export const dancingScript = Dancing_Script({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const greatVibes = Great_Vibes({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

export const alexBrush = Alex_Brush({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

export const allura = Allura({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

export const parisienne = Parisienne({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

export const pinyonScript = Pinyon_Script({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

export const sacramento = Sacramento({
  weight: ["400"],
  subsets: ["latin"],
  display: "swap",
});

export const tangerine = Tangerine({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const amaticSC = Amatic_SC({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

// ─── Sans-serif (body text, mô tả) ───────────────────────────────

export const openSans = Open_Sans({
  weight: ["400", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const trirong = Trirong({
  weight: ["400", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const balooBhai2 = Baloo_Bhai_2({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

// ─── Shortcut object ──────────────────────────────────────────────

export const fonts = {
  // UI
  manrope,
  // Heading / Serif
  playfair,
  cormorant,
  libreBaskerville,
  merriweather,
  // Script / Handwriting
  dancingScript,
  greatVibes,
  alexBrush,
  allura,
  parisienne,
  pinyonScript,
  sacramento,
  tangerine,
  amaticSC,
  // Sans-serif
  openSans,
  roboto,
  trirong,
  balooBhai2,
} as const;
