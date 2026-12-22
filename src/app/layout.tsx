import type { Metadata } from "next";
import { Playfair_Display, Cormorant, PT_Serif, PT_Sans, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  weight: ["400", "700"],
  subsets: ["cyrillic", "latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant({
  weight: ["300", "400", "500", "600"],
  subsets: ["cyrillic", "latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const ptSerif = PT_Serif({
  weight: ["400", "700"],
  subsets: ["cyrillic", "latin"],
  variable: "--font-pt-serif",
  display: "swap",
});

const ptSans = PT_Sans({
  weight: ["400", "700"],
  subsets: ["cyrillic", "latin"],
  variable: "--font-pt-root",
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "600"],
  subsets: ["cyrillic", "latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "АКОСТЭ — Алтайская краевая общественная организация специалистов судебно-технической экспертизы",
  description: "Независимая судебная экспертиза в Алтайском крае. 34 вида экспертиз. г. Барнаул. ИНН 2225045438.",
  keywords: ["судебная экспертиза", "Алтайский край", "Барнаул", "экспертиза", "АКОСТЭ"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      className={`${playfair.variable} ${cormorant.variable} ${ptSerif.variable} ${ptSans.variable} ${inter.variable}`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
