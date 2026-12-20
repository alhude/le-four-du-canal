"use client"; // Ce composant réagit dans le navigateur (fenêtre de confirmation).

import Link from "next/link";
import { useActionState, useId, useRef } from "react";
import {
  changerDepot,
  supprimerParticipant,
  type EtatAction,
} from "@/app/admin/actions";

export function ActionsParticipant({
  id,
  nom,
  deposee,
  aDesNotes,
}: {
  id: string;
  nom: string;
  deposee: boolean;
  aDesNotes: boolean;
}) {
  const fenetre = useRef<HTMLDialogElement>(null);
  const titre = useId();
  const [depot, envoyerDepot, depotEnCours] = useActionState(
    (): Promise<EtatAction> => changerDepot(id, !deposee),
    {},
  );
  const [suppression, supprimer, suppressionEnCours] = useActionState(
    (): Promise<EtatAction> => supprimerParticipant(id),
    {},
  );

  return (
    <div className="flex flex-col gap-2">
      {deposee ? (
        <Link
          href={`/admin/notes/${id}`}
          aria-label={`Saisir les notes : ${nom}`}
          className="btn-secondaire"
        >
          Saisir les notes
        </Link>
      ) : (
        <p className="texte-petit text-texte-doux">
          Notes : possibles après le dépôt de la galette.
        </p>
      )}
      {deposee && aDesNotes ? (
        <p className="texte-petit text-texte-doux">
          Dépôt non annulable : des notes sont saisies.
        </p>
      ) : (
        <form action={envoyerDepot} className="flex flex-col">
          <button
            type="submit"
            disabled={depotEnCours}
            aria-label={`${deposee ? "Annuler le dépôt" : "Marquer comme déposée"} : ${nom}`}
            className="btn-secondaire"
          >
            {depotEnCours
              ? "Enregistrement…"
              : deposee
                ? "Annuler le dépôt"
                : "Marquer comme déposée"}
          </button>
        </form>
      )}
      {depot.erreur && (
        <p role="alert" className="message-erreur">
          {depot.erreur}
        </p>
      )}
      <button
        type="button"
        aria-label={`Supprimer : ${nom}`}
        onClick={() => fenetre.current?.showModal()}
        className="btn-danger"
      >
        Supprimer
      </button>

      <dialog
        ref={fenetre}
        aria-labelledby={titre}
        className="carte m-auto w-[calc(100%-40px)] max-w-[480px] text-texte backdrop:bg-texte/50"
      >
        <div className="flex flex-col gap-4">
          <h2 id={titre} className="text-2xl [overflow-wrap:anywhere]">
            Supprimer {nom} ?
          </h2>
          <p>
            Cette inscription et ses notes seront effacées définitivement, et sa
            place sera libérée.
          </p>
          {suppression.erreur && (
            <p role="alert" className="message-erreur">
              {suppression.erreur}
            </p>
          )}
          <form action={supprimer} className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => fenetre.current?.close()}
              className="btn-secondaire"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={suppressionEnCours}
              className="btn-danger"
            >
              {suppressionEnCours
                ? "Suppression…"
                : "Supprimer définitivement"}
            </button>
          </form>
        </div>
      </dialog>
    </div>
  );
}
