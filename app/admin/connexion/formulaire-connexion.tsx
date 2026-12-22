"use client"; // Ce composant réagit dans le navigateur (messages, bouton en attente).

import { useActionState } from "react";
import { seConnecter, type EtatConnexion } from "@/app/admin/actions";
import { Champ } from "@/app/champ";

const etatInitial: EtatConnexion = { essai: 0, email: "", erreurs: {} };

export function FormulaireConnexion() {
  const [etat, envoyer, enCours] = useActionState(seConnecter, etatInitial);
  return (
    <form action={envoyer} noValidate>
      {/* La clé change après un refus : l'e-mail saisi se réaffiche. */}
      <div key={etat.essai} className="flex flex-col gap-4 text-base">
        {etat.messageGeneral && (
          <p
            role="alert"
            className="rounded-champ border border-erreur p-3 text-erreur"
          >
            {etat.messageGeneral}
          </p>
        )}
        <Champ
          nom="email"
          libelle="E-mail"
          type="email"
          valeur={etat.email}
          erreur={etat.erreurs.email}
          autoComplete="username"
          asterisque={false}
        />
        <Champ
          nom="motDePasse"
          libelle="Mot de passe"
          type="password"
          valeur=""
          erreur={etat.erreurs.motDePasse}
          autoComplete="current-password"
          asterisque={false}
        />
        <button type="submit" disabled={enCours} className="btn-principal">
          {enCours ? "Connexion en cours…" : "Se connecter"}
        </button>
      </div>
    </form>
  );
}
