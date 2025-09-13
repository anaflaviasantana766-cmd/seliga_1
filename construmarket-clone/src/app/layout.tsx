import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Construmarket - Hub de Soluções Digitais para Construção Civil",
  description: "Plataformas integradas para gestão, manutenção, compras e inteligência de mercado na construção civil, facilities e manutenção industrial.",
  keywords: "construção civil, gestão de projetos, manutenção predial, marketplace, facilities, manutenção industrial",
  authors: [{ name: "Construmarket" }],
  openGraph: {
    title: "Construmarket - Hub de Soluções Digitais",
    description: "Plataformas integradas para construção civil, facilities e manutenção industrial",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
