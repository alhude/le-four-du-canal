import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EnTeteAdmin, PiedAdmin } from "@/app/admin/en-tete";
import { lireNotes } from "@/lib/lecture-notes";
import { compterNotes, NOTES_PAR_GALETTE, versSaisie } from "@/lib/notes";
import { lireParticipants } from "@/lib/participants";
import { FormulaireNotes } from "./formulaire-notes";

export const metadata: Metadata = {
  title: "Notes du jury — Le Four du Canal",
  robots: { index: false, follow: false },
};

export default function PageNotes({ params }: PageProps<"/admin/notes/[id]">) {
  return (
    <>
      <EnTeteAdmin />
      <main className="conteneur flex flex-col gap-6 pt-8 pb-12 md:pt-12">
        <Link
          href="/admin"
          className="inline-flex min-h-11 items-center self-start"
        >
          Retour aux participants
        </Link>
        <h1>Notes du jury</h1>
        {/* Suspense : texte d'attente pendant la lecture des notes. */}
        <Suspense fallback={<p>Chargement des notes…</p>}>
          {params.then(({ id }) => (
            <Saisie id={id} />
          ))}
        </Suspense>
      </main>
      <PiedAdmin />
    </>
  );
}

async function Saisie({ id }: { id: string }) {
  const participants = await lireParticipants();
  const participant = participants?.find((p) => p.id === id);
  if (participants && !participant) {
    return (
      <p role="alert" className="carte text-erreur">
        Ce participant n&apos;est plus dans la liste.
      </p>
    );
  }

  if (participant && !participant.galette_deposee) {
    return (
      <p role="alert" className="carte">
        La galette de {participant.prenom} {participant.nom} n&apos;est pas
        encore déposée. Marquez-la comme déposée dans la liste des participants
        pour pouvoir saisir ses notes.
      </p>
    );
  }

  const notes = participant ? await lireNotes(id) : null;
  if (!participant || !notes) {
    return (
      <p role="alert" className="carte text-erreur">
        Les notes sont momentanément indisponibles. Veuillez recharger la page
        dans quelques minutes.
      </p>
    );
  }

  const nombre = compterNotes(notes);
  return (
    <>
      <div className="[overflow-wrap:anywhere]">
        <h2>{participant.nom_galette}</h2>
        <p>
          Galette de {participant.prenom} {participant.nom}
        </p>
        <p className="badge mt-2">
          {nombre === NOTES_PAR_GALETTE && "Notée : "}
          {nombre} / {NOTES_PAR_GALETTE} notes enregistrées
        </p>
      </div>
      <FormulaireNotes participantId={id} notes={versSaisie(notes)} />
    </>
  );
}
