import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const body = DM_Sans({ variable: "--font-body", subsets: ["latin", "latin-ext"] });
const display = Fraunces({ variable: "--font-display", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://menumobi-seitse-c-demo.popartee.chatgpt.site"),
  title: "MenuMobi demo · Trilingual QR menu for cafés",
  description: "A live Estonian, Russian and English mobile-menu concept. MenuMobi setup costs €19 once, with no subscription.",
  keywords: ["QR menu", "café menu", "restaurant menu", "multilingual menu", "Tallinn"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "MenuMobi",
    title: "MenuMobi · A trilingual mobile menu for €19",
    description: "See a live three-language QR-menu concept for cafés. One-time setup, no subscription.",
    locale: "et_EE",
    alternateLocale: ["ru_RU", "en_US"],
  },
  twitter: {
    card: "summary",
    title: "MenuMobi · A trilingual mobile menu for €19",
    description: "A live three-language QR-menu concept for cafés. One-time setup, no subscription.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="et">
      <body className={`${body.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
