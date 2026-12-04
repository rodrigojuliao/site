import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { offerConfig } from "@/config/offer";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${offerConfig.brand.name} — ${offerConfig.brand.slogan}`,
  description: offerConfig.hero.subtitle,
  keywords: [
    "Clube dos Pequenos Descobridores",
    "atividades educativas infantis",
    "apostila infantil PDF",
    "alfabetização lúdica",
    "consciência fonológica",
    "atividades para crianças",
  ],
  openGraph: {
    title: `${offerConfig.brand.name} — ${offerConfig.brand.slogan}`,
    description: offerConfig.hero.subtitle,
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFFDF8] text-[#1E1B4B]">
        {children}
      </body>
    </html>
  );
}
