import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

// Polices du design system (docs/04-design-system.md)
// Anton : titres (graisse unique 400) · Inter : texte (graisses 400 et 600)
const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Concours de galettes des rois — Le Four du Canal",
  description:
    "Participez au concours amateur de galettes des rois du Four du Canal : inscription gratuite, 30 places.",
  // Concours fictif : on demande aux moteurs de recherche de ne pas l'afficher.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${anton.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Bandeau d'honnêteté, affiché en haut de toutes les pages. */}
        <p className="texte-petit bg-pate px-5 py-2 text-center">
          <span aria-hidden="true" className="text-dore">
            ★
          </span>{" "}
          <strong>Projet d&apos;école :</strong> ce concours est fictif.
        </p>
        {children}
      </body>
    </html>
  );
}
