import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const body = DM_Sans({ variable: "--font-body", subsets: ["latin", "latin-ext"] });
const display = Fraunces({ variable: "--font-display", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Seitse C · Mobile menu concept",
  description: "A trilingual mobile QR menu concept for Seitse C café in Tallinn.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="et">
      <body className={`${body.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
