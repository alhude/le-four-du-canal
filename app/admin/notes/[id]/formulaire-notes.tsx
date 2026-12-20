"use client"; // Ce composant réagit dans le navigateur (messages, bouton en attente).

import { useRouter } from "next/navigation";
import { useActionState, useId, useState } from "react";
import { enregistrerNotes, type EtatNotes } from "@/app/admin/actions";
import { lienErreur, MessageErreur } from "@/app/champ";
import {
  criteresNotes,
  juresNotes,
  nomChamp,
  NOTES_PAR_GALETTE,
  type SaisieNotes,
} from "@/lib/notes";

type Proprietes = { participantId: string; notes: SaisieNotes };

// Next.js garde en mémoire les pages quittées. Cette clé change à chaque
// nouvelle ouverture : la grille repart toujours des notes de la base.
export function FormulaireNotes(proprietes: Proprietes) {
  const { bfcacheId } = useRouter();
  return <Grille key={bfcacheId} {...proprietes} />;
}

function Grille({ participantId, notes }: Proprietes) {
  const [etat, envoyer, enCours] = useActionState<EtatNotes, FormData>(
    enregistrerNotes.bind(null, participantId),
    { essai: 0, saisie: notes, erreurs: {} },
  );
  // Retient si une note a été changée depuis le dernier envoi.
  const [essaiModifie, setEssaiModifie] = useState<number | null>(null);
  const modifie = essaiModifie === etat.essai;
  const prefixe = useId();

  return (
    <form
      action={envoyer}
      onChange={() => setEssaiModifie(etat.essai)}
      noValidate
      className="flex flex-col gap-6 text-base"
    >
      <p>
        Notes entières de 0 à 10. Laissez une case vide si la note manque
        encore : vous pourrez la compléter plus tard.
      </p>

      {/* La clé change après chaque envoi : la saisie se réaffiche. */}
      <fieldset
        key={etat.essai}
        disabled={enCours}
        className="grid min-w-0 gap-4 lg:grid-cols-3"
      >
        <legend className="sr-only">Notes des trois jurés</legend>
        {juresNotes.map((jure) => (
          <div
            key={jure.cle}
            role="group"
            aria-labelledby={`${prefixe}${jure.cle}`}
            className="carte flex flex-col gap-4"
          >
            <h3 id={`${prefixe}${jure.cle}`}>{jure.nom}</h3>
            {criteresNotes.map((critere) => {
              const champ = nomChamp(jure.cle, critere.cle);
              const id = `${prefixe}${champ}`;
              const erreur = etat.erreurs[champ];
              return (
                <div key={critere.cle}>
                  <label htmlFor={id} className="libelle">
                    {critere.nom}
                  </label>
                  {/* type « text » : une saisie invalide arrive telle quelle
                      au serveur, qui peut alors la signaler. */}
                  <input
                    id={id}
                    name={champ}
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    defaultValue={etat.saisie[champ] ?? ""}
                    className="champ"
                    {...lienErreur(id, erreur)}
                  />
                  <MessageErreur nom={id} erreur={erreur} />
                </div>
              );
            })}
          </div>
        ))}
      </fieldset>

      <div className="flex flex-col gap-3">
        {etat.messageErreur && (
          <p
            role="alert"
            className="rounded-champ border border-erreur p-3 text-erreur"
          >
            {etat.messageErreur}
          </p>
        )}
        <p role="status" className="font-semibold">
          {modifie ? (
            "Modifications non enregistrées."
          ) : etat.enregistrees !== undefined ? (
            <span className="text-succes">
              Notes enregistrées : {etat.enregistrees} / {NOTES_PAR_GALETTE}.
            </span>
          ) : null}
        </p>
        <button
          type="submit"
          disabled={enCours}
          className="btn-principal sm:self-start"
        >
          {enCours ? "Enregistrement…" : "Enregistrer les notes"}
        </button>
      </div>
    </form>
  );
}
