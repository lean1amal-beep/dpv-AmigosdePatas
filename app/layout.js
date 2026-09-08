import { Montserrat, Permanent_Marker, Playfair_Display, Quicksand } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const permanentMarker = Permanent_Marker({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-permanent-marker",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata = {
  title: "Amigos de Patas | Centro de Estética Animal — Queimados, RJ",
  description:
    "Banho e tosa com carinho, paciência e capricho para seu pet sair cheiroso, bem escovado e lindo de verdade. Centro de estética animal em Queimados, RJ.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${permanentMarker.variable} ${playfair.variable} ${quicksand.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
