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
  title: "AimXperience - Entrenador de Puntería",
  description: "Mejora tu precisión y reflejos con AimXperience, el entrenador de puntería más avanzado. Desafíos progresivos, efectos visuales impresionantes y mecánicas de juego dinámicas.",
  keywords: "aim trainer, entrenador puntería, juego precisión, reflejos, shooter training",
  authors: [{ name: "AimXperience Team" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
