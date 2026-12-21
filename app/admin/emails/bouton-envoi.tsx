"use client"; // Ce composant réagit dans le navigateur (fenêtre de confirmation).

import { useActionState, useId, useLayoutEffect, useRef } from "react";
import { envoyerATous, type EtatEnvoi } from "@/app/admin/actions";

export function BoutonEnvoi({
  type,
  libelle,
  nombre,
  blocage,
}: {
  type: "rappel" | "resultats";
  libelle: string;
  nombre: number; // Nombre d'inscrits, donc d'e-mails.
  blocage?: string; // Raison pour laquelle l'envoi est impossible.
}) {
  const fenetre = useRef<HTMLDialogElement>(null);
  const titre = useId();
  const aide = useId();
  const [etat, envoyer, enCours] = useActionState(
    async (): Promise<EtatEnvoi> => {
      const resultat = await envoyerATous(type);
      fenetre.current?.close();
      return resultat;
    },
    {},
  );

  // Fenêtre refermée si l'on quitte la page.
  useLayoutEffect(() => {
    const element = fenetre.current;
    return () => element?.close();
  }, []);

  const pluriel = nombre > 1 ? "s" : "";
  return (
    <div className="flex flex-col items-start gap-3">
      <button
        type="button"
        disabled={Boolean(blocage) || nombre === 0}
        aria-describedby={blocage ? aide : undefined}
        onClick={() => fenetre.current?.showModal()}
        className="btn-principal disabled:cursor-not-allowed disabled:opacity-50"
      >
        {libelle}
      </button>
      {blocage && (
        <p id={aide} className="aide">
          {blocage}
        </p>
      )}
      <Resultat etat={etat} />

      <dialog
        ref={fenetre}
        aria-labelledby={titre}
        className="carte m-auto w-[calc(100%-40px)] max-w-[480px] text-texte backdrop:bg-texte/50"
      >
        <div className="flex flex-col gap-4">
          <h2 id={titre} className="text-2xl">
            {libelle} ?
          </h2>
          <p>
            {nombre} e-mail{pluriel} vont partir, un par inscrit. Comptez
            environ {nombre} seconde{pluriel}.
          </p>
          <p className="texte-petit">
            Mode test : ils arriveront tous à l&apos;adresse de la développeuse.
          </p>
          <form action={envoyer} className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={enCours}
              onClick={() => fenetre.current?.close()}
              className="btn-secondaire"
            >
              Annuler
            </button>
            <button type="submit" disabled={enCours} className="btn-principal">
              {enCours ? "Envoi en cours…" : "Envoyer"}
            </button>
          </form>
        </div>
      </dialog>
    </div>
  );
}

function Resultat({ etat }: { etat: EtatEnvoi }) {
  if (etat.erreur) {
    return (
      <p role="alert" className="message-erreur">
        {etat.erreur}
      </p>
    );
  }
  if (!etat.bilan) return null;
  const { envoyes, erreurs, nonEnvoyes } = etat.bilan;
  const parties = [
    `${envoyes} envoyé${envoyes > 1 ? "s" : ""} (mode test)`,
    `${erreurs} erreur${erreurs > 1 ? "s" : ""}`,
  ];
  if (nonEnvoyes > 0) {
    parties.push(`${nonEnvoyes} non envoyé${nonEnvoyes > 1 ? "s" : ""}`);
  }
  return (
    <div
      role="status"
      className={`texte-petit font-semibold ${erreurs + nonEnvoyes > 0 ? "text-erreur" : "text-succes"}`}
    >
      <p>{parties.join(" · ")}.</p>
      {nonEnvoyes > 0 && (
        <p>L&apos;envoi s&apos;est arrêté après {ECHECS} erreurs de suite.</p>
      )}
      {erreurs > 0 && <p>Le détail est dans l&apos;historique ci-dessous.</p>}
    </div>
  );
}

const ECHECS = 3; // Même valeur que dans app/admin/actions.ts.
