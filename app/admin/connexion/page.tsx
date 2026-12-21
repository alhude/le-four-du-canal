import type { Metadata } from "next";
import { EnTeteSimple } from "@/app/en-tete-simple";
import { FormulaireConnexion } from "./formulaire-connexion";

export const metadata: Metadata = {
  title: "Connexion organisatrice — Le Four du Canal",
  robots: { index: false, follow: false },
};

export default function PageConnexion() {
  return (
    <>
      <EnTeteSimple />
      <main className="conteneur pt-4 pb-12">
        <div className="mx-auto flex max-w-[480px] flex-col gap-6">
          <div className="flex flex-col gap-4">
            <p className="sur-titre">Outil de l&apos;organisatrice</p>
            <h1>Connexion</h1>
          </div>
          <p>Cet espace est réservé à l&apos;organisatrice du concours.</p>
          <div className="carte">
            <FormulaireConnexion />
          </div>
        </div>
      </main>
    </>
  );
}
