import Link from "next/link";
import { EnTeteSimple } from "@/app/en-tete-simple";

// Page affichée pour une adresse qui n'existe pas.
export default function PageIntrouvable() {
  return (
    <>
      <EnTeteSimple />
      <main className="conteneur pt-4 pb-12">
        <div className="carte mx-auto flex max-w-[720px] flex-col gap-4">
          <p className="sur-titre">Erreur 404</p>
          <h1>Page introuvable</h1>
          <p>Cette adresse ne correspond à aucune page du concours.</p>
          <Link href="/" className="btn-principal self-start">
            Aller à la page du concours
          </Link>
        </div>
      </main>
    </>
  );
}
