import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, Caveat, JetBrains_Mono } from "next/font/google";
import SurfaceFinish from "@/components/SurfaceFinish";
import "./globals.css";

/**
 * Esboço conceito criado por Lucas Bohrer (14/12/2026).
 * Uso comercial somente mediante contrato — ver LICENSE.
 */

const barlowCond = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-cond",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-jetbrains",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  title: "ATIVA | Pilates, Funcional & Corrida — São Leopoldo",
  description:
    "Studio no Centro de São Leopoldo com pilates, força, assessoria de corrida, fisioterapia e nutrição. Turmas reduzidas, treino individualizado e agendamento da primeira aula.",
  authors: [{ name: "Lucas Bohrer" }],
  creator: "Lucas Bohrer",
  publisher: "Lucas Bohrer",
  other: {
    copyright: "© 2026 Lucas Bohrer — esboço conceito, uso comercial somente mediante contrato",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${barlowCond.variable} ${barlow.variable} ${jetbrains.variable} ${caveat.variable}`}
    >
      <body data-conceito="lucas-bohrer" className="grain">
        {children}
        <SurfaceFinish />
      </body>
    </html>
  );
}
