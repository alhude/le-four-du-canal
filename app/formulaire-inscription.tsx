"use client"; // Ce composant réagit dans le navigateur (messages, bouton en attente).

import { useActionState, useEffect, useRef, useState } from "react";
import { inscrire, type EtatFormulaire } from "@/app/actions";
import {
  garnitures,
  valeursVides,
  type Erreurs,
  type Valeurs,
} from "@/lib/validation";

const etatInitial: EtatFormulaire = {
  essai: 0,
  valeurs: valeursVides,
  erreurs: {},
};

export function FormulaireInscription() {
  const [etat, envoyer, enCours] = useActionState(inscrire, etatInitial);
  const formulaire = useRef<HTMLFormElement>(null);
  const { valeurs, erreurs } = etat;
  const nombreErreurs = Object.keys(erreurs).length;

  // Après un refus, placer le curseur sur le premier champ à corriger.
  useEffect(() => {
    if (etat.essai > 0) {
      formulaire.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    }
  }, [etat.essai]);

  return (
    // noValidate : nos messages en français remplacent ceux du navigateur.
    <form ref={formulaire} action={envoyer} noValidate>
      {/* La clé change après un refus : les champs se réaffichent avec la saisie. */}
      <div key={etat.essai} className="flex flex-col gap-6 text-base">
        {(nombreErreurs > 0 || etat.messageGeneral) && (
          <p
            role="alert"
            className="rounded-champ border border-erreur p-3 text-erreur"
          >
            {etat.messageGeneral ??
              (nombreErreurs === 1
                ? "1 champ est à corriger."
                : `${nombreErreurs} champs sont à corriger.`)}
          </p>
        )}

        <div className="grid items-start gap-4 md:grid-cols-2">
          <Champ
            nom="prenom"
            libelle="Prénom"
            valeur={valeurs.prenom}
            erreur={erreurs.prenom}
            autoComplete="given-name"
          />
          <Champ
            nom="nom"
            libelle="Nom"
            valeur={valeurs.nom}
            erreur={erreurs.nom}
            autoComplete="family-name"
          />
          <Champ
            nom="email"
            libelle="E-mail"
            type="email"
            valeur={valeurs.email}
            erreur={erreurs.email}
            autoComplete="email"
          />
          <Champ
            nom="telephone"
            libelle="Téléphone"
            type="tel"
            valeur={valeurs.telephone}
            erreur={erreurs.telephone}
            autoComplete="tel"
          />
          <Champ
            nom="nomGalette"
            libelle="Nom de votre galette"
            valeur={valeurs.nomGalette}
            erreur={erreurs.nomGalette}
            autoComplete="off"
          />
          <div>
            <label htmlFor="garniture" className="libelle">
              Garniture
            </label>
            <select
              id="garniture"
              name="garniture"
              required
              defaultValue={valeurs.garniture}
              className="champ"
              {...lienErreur("garniture", erreurs.garniture)}
            >
              <option value="">Choisissez une garniture</option>
              {garnitures.map((garniture) => (
                <option key={garniture.valeur} value={garniture.valeur}>
                  {garniture.texte}
                </option>
              ))}
            </select>
            <MessageErreur nom="garniture" erreur={erreurs.garniture} />
          </div>
        </div>

        <ChampsMineur valeurs={valeurs} erreurs={erreurs} />

        <div>
          <label className="case">
            <input
              type="checkbox"
              name="reglement"
              value="oui"
              required
              defaultChecked={valeurs.reglement}
              {...lienErreur("reglement", erreurs.reglement)}
            />
            <span>
              J&apos;accepte le règlement et l&apos;utilisation de mes données
              pour l&apos;organisation du concours.
            </span>
          </label>
          <MessageErreur nom="reglement" erreur={erreurs.reglement} />
          {/* Nouvel onglet : la saisie en cours n'est pas perdue. */}
          <a
            href="/reglement"
            target="_blank"
            className="inline-flex min-h-11 items-center"
          >
            Lire le règlement (nouvel onglet)
          </a>
        </div>

        <button type="submit" disabled={enCours} className="btn-principal">
          {enCours ? "Enregistrement en cours…" : "Valider mon inscription"}
        </button>
      </div>
    </form>
  );
}

// Case « moins de 18 ans » : la cocher fait apparaître les champs du parent.
function ChampsMineur({
  valeurs,
  erreurs,
}: {
  valeurs: Valeurs;
  erreurs: Erreurs;
}) {
  const [mineur, setMineur] = useState(valeurs.mineur);
  return (
    <div className="flex flex-col gap-3">
      <label className="case">
        <input
          type="checkbox"
          name="mineur"
          value="oui"
          defaultChecked={valeurs.mineur}
          onChange={(evenement) => setMineur(evenement.target.checked)}
        />
        <span>J&apos;ai moins de 18 ans</span>
      </label>
      {mineur && (
        <fieldset className="rounded-carte bg-pate p-4">
          <legend className="sr-only">Autorisation d&apos;un parent</legend>
          <div className="flex flex-col gap-4">
            <p>
              L&apos;accord d&apos;un parent est nécessaire. Il doit remplir
              cette partie.
            </p>
            <Champ
              nom="parentNom"
              libelle="Prénom et nom du parent"
              valeur={valeurs.parentNom}
              erreur={erreurs.parentNom}
              autoComplete="off"
            />
            <Champ
              nom="parentEmail"
              libelle="E-mail du parent"
              type="email"
              valeur={valeurs.parentEmail}
              erreur={erreurs.parentEmail}
              autoComplete="off"
            />
            <div>
              <label className="case">
                <input
                  type="checkbox"
                  name="autorisation"
                  value="oui"
                  required
                  defaultChecked={valeurs.autorisation}
                  {...lienErreur("autorisation", erreurs.autorisation)}
                />
                <span>J&apos;autorise mon enfant à participer au concours.</span>
              </label>
              <MessageErreur nom="autorisation" erreur={erreurs.autorisation} />
            </div>
          </div>
        </fieldset>
      )}
    </div>
  );
}

// Relie un champ à son message d'erreur, pour les lecteurs d'écran.
function lienErreur(nom: string, erreur?: string) {
  return erreur
    ? { "aria-invalid": true, "aria-describedby": `${nom}-erreur` }
    : {};
}

function MessageErreur({ nom, erreur }: { nom: string; erreur?: string }) {
  if (!erreur) return null;
  return (
    <p id={`${nom}-erreur`} className="message-erreur">
      {erreur}
    </p>
  );
}

function Champ({
  nom,
  libelle,
  valeur,
  erreur,
  type = "text",
  autoComplete,
}: {
  nom: string;
  libelle: string;
  valeur: string;
  erreur?: string;
  type?: string;
  autoComplete: string;
}) {
  return (
    <div>
      <label htmlFor={nom} className="libelle">
        {libelle}
      </label>
      <input
        id={nom}
        name={nom}
        type={type}
        required
        defaultValue={valeur}
        autoComplete={autoComplete}
        className="champ"
        {...lienErreur(nom, erreur)}
      />
      <MessageErreur nom={nom} erreur={erreur} />
    </div>
  );
}
