import { seDeconnecter } from "@/app/admin/actions";
import { Couronne } from "@/app/couronne";
import { boutique } from "@/lib/concours";

// En-tête des pages de l'outil, avec le bouton de déconnexion.
export function EnTeteAdmin() {
  return (
    <header className="conteneur flex flex-wrap items-center justify-between gap-3 py-3">
      <p className="inline-flex items-center gap-2 font-titre text-xl font-semibold">
        <Couronne />
        {boutique.nom}
      </p>
      <form action={seDeconnecter}>
        <button type="submit" className="btn-secondaire text-base">
          Se déconnecter
        </button>
      </form>
    </header>
  );
}
