import type { Metadata } from "next";
import { 
  Bebas_Neue, 
  Plus_Jakarta_Sans, 
  Cormorant_Garamond, 
  Mulish, 
  Syne, 
  DM_Sans, 
  Outfit 
} from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DemoStore Argentina - Demos Web de Alto Impacto",
  description: "Demos web premium y mini aplicaciones interactivas de alta conversión para negocios locales en Argentina. Diseñado para optimizar ventas por WhatsApp, turnos y reservas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`
        ${bebasNeue.variable} 
        ${plusJakartaSans.variable} 
        ${cormorantGaramond.variable} 
        ${mulish.variable} 
        ${syne.variable} 
        ${dmSans.variable} 
        ${outfit.variable} 
        h-full antialiased
      `}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 selection:bg-rose-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}

