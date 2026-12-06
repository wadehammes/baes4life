import { Belanosima, SN_Pro, Source_Sans_3 } from "next/font/google";

export const belenosima = Belanosima({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-belenosima",
});

export const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-source-sans",
});

export const snPro = SN_Pro({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-sn-pro",
  adjustFontFallback: false,
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});
