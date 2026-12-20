import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const display = Manrope({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const description = "Um lugar para pertencer, crescer na Palavra e viver a fé. Conheça o Ministério Palavra da Vida, na Rua Paranaíba, 419 — Operário, Rio das Ostras/RJ. @palavradavida.mpdv";

export const metadata: Metadata = {
  title: "Palavra da Vida | Uma fé viva. Uma família para você.",
  description,
  applicationName: "Palavra da Vida",
  keywords: ["Ministério Palavra da Vida", "igreja Rio das Ostras", "Operário", "palavradavida.mpdv", "Rua Paranaíba 419"],
  openGraph: {
    title: "Ministério Palavra da Vida — Rio das Ostras",
    description,
    type: "website",
    locale: "pt_BR",
  },
  icons: { icon: "/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#161614" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
