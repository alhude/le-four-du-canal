import Link from "next/link";
import { seDeconnecter } from "@/app/admin/actions";
import { Couronne } from "@/app/couronne";
import { boutique } from "@/lib/concours";

const pages = [
  { adresse: "/admin", nom: "Participants" },
  { adresse: "/admin/classement", nom: "Classement" },
  { adresse: "/admin/emails", nom: "E-mails" },
];

// En-tête des pages de l'outil : navigation, et bouton de déconnexion sur grand écran.
// « actuelle » : l'adresse de la page affichée, mise en évidence dans le menu.
export function EnTeteAdmin({ actuelle }: { actuelle?: string }) {
  return (
    <header className="fond-sombre">
      <div className="conteneur flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3">
        <p className="inline-flex items-center gap-2 text-lg font-semibold text-white">
          <Couronne />
          {boutique.nom}
        </p>
        <nav aria-label="Outil de l'organisatrice" className="flex gap-6">
          {pages.map(({ adresse, nom }) => (
            <Link
              key={adresse}
              href={adresse}
              aria-current={adresse === actuelle ? "page" : undefined}
              className="inline-flex min-h-11 items-center border-y-2 border-transparent text-base aria-[current=page]:border-b-dore aria-[current=page]:font-semibold aria-[current=page]:no-underline"
            >
              {nom}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <BoutonDeconnexion />
        </div>
      </div>
    </header>
  );
}

// Sur téléphone, le bouton de déconnexion est tout en bas de la page,
// pour laisser la place au contenu.
export function PiedAdmin() {
  return (
    <footer className="conteneur pb-12 md:hidden">
      <BoutonDeconnexion />
    </footer>
  );
}

function BoutonDeconnexion() {
  return (
    <form action={seDeconnecter} className="flex flex-col">
      <button type="submit" className="btn-secondaire text-base">
        Se déconnecter
      </button>
    </form>
  );
}
