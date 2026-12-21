import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";
import { EnTeteSimple } from "@/app/en-tete-simple";
import { boutique, concours, deroule } from "@/lib/concours";

export const metadata: Metadata = {
  title: "Confirmation d'inscription — Le Four du Canal",
  robots: { index: false, follow: false },
};

export default function PageMerci() {
  return (
    <>
      <EnTeteSimple />
      <main className="conteneur pt-4 pb-12">
        <div className="mx-auto flex max-w-[720px] flex-col gap-6">
          {/* Suspense : texte d'attente pendant la lecture de l'inscription. */}
          <Suspense fallback={<p>Chargement de votre confirmation…</p>}>
            <Confirmation />
          </Suspense>
          <Link href="/" className="btn-secondaire">
            Retour à la page du concours
          </Link>
        </div>
      </main>
    </>
  );
}

async function Confirmation() {
  const inscription = lire((await cookies()).get("inscription")?.value);

  // Page ouverte sans inscription récente : ne rien confirmer.
  if (!inscription) {
    return (
      <div className="carte flex flex-col gap-4">
        <h1>Aucune inscription récente</h1>
        <p>
          Cette page s&apos;affiche juste après une inscription, pendant 10
          minutes. Si vous avez déjà vu votre confirmation, votre inscription
          est bien enregistrée.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="carte flex flex-col items-center gap-4 text-center">
        <span className="flex size-16 items-center justify-center rounded-full border-2 border-succes text-succes">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <path d="M5 12l5 5 9-10" />
          </svg>
        </span>
        <h1 className="max-w-full break-words">
          Merci {inscription.prenom}, c&apos;est noté !
        </h1>
        <p className="max-w-full break-words">
          Votre galette <strong>« {inscription.nomGalette} »</strong> est bien
          inscrite au concours.
        </p>
      </div>
      <div className="fond-sombre flex flex-col gap-4 rounded-carte p-6 md:p-8">
        <p className="sur-titre">Le jour J</p>
        <h2>Rendez-vous le {concours.date.toLowerCase()}</h2>
        <ul className="flex flex-col gap-2">
          {deroule.map((etape) => (
            <li key={etape.heure}>
              <strong className="text-dore">{etape.heure}</strong> ·{" "}
              {etape.titre}
            </li>
          ))}
        </ul>
        <p className="texte-petit">
          {boutique.nom}, {boutique.adresse} (adresse fictive)
        </p>
      </div>
      <p className="texte-petit text-texte-doux">
        {inscription.envoi === "envoye"
          ? "Mode test : l'e-mail de confirmation est envoyé uniquement à l'adresse de la développeuse. Vous ne le recevrez pas : notez bien ces informations."
          : "L'e-mail de confirmation n'a pas pu être envoyé, mais votre inscription est bien enregistrée. Notez bien ces informations."}
      </p>
    </>
  );
}

// Le contenu d'un cookie peut être modifié par le visiteur : on le vérifie.
function lire(contenu?: string) {
  if (!contenu) return null;
  try {
    const { prenom, nomGalette, envoi } = JSON.parse(contenu);
    return typeof prenom === "string" && typeof nomGalette === "string"
      ? { prenom, nomGalette, envoi }
      : null;
  } catch {
    return null;
  }
}
