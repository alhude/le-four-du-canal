import Link from "next/link";
import { Couronne } from "@/app/couronne";
import { boutique } from "@/lib/concours";

// En-tête des pages secondaires (confirmation, règlement).
export function EnTeteSimple() {
  return (
    <header className="conteneur py-3">
      <Link
        href="/"
        aria-label={`${boutique.nom}, page du concours`}
        className="inline-flex min-h-11 items-center gap-2 font-titre text-xl font-semibold text-texte no-underline"
      >
        <Couronne />
        {boutique.nom}
      </Link>
    </header>
  );
}
