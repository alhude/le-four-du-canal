"use server"; // Ce code s'exécute sur le serveur, jamais dans le navigateur.

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { envoyerEmail } from "@/lib/emails";
import { modeleConfirmation } from "@/lib/modele-confirmation";
import { lireEtatInscriptions } from "@/lib/places";
import { connexionBase } from "@/lib/supabase";
import {
  garnitures,
  lireFormulaire,
  normaliserTelephone,
  verifier,
  type Erreurs,
  type Valeurs,
} from "@/lib/validation";

export type EtatFormulaire = {
  essai: number; // Change à chaque envoi refusé, pour réafficher la saisie.
  valeurs: Valeurs;
  erreurs: Erreurs;
  messageGeneral?: string;
};

export async function inscrire(
  etat: EtatFormulaire,
  donnees: FormData,
): Promise<EtatFormulaire> {
  const valeurs = lireFormulaire(donnees);
  const refuser = (erreurs: Erreurs, messageGeneral?: string) => ({
    essai: etat.essai + 1,
    valeurs,
    erreurs,
    messageGeneral,
  });

  // Recharge la page, qui affiche alors « Inscriptions closes ».
  const refuserCarClos = () => {
    refresh();
    return refuser({}, "Les inscriptions sont closes.");
  };

  // 1. Vérifier que les inscriptions sont encore ouvertes.
  if ((await lireEtatInscriptions()).statut !== "ouvert") {
    return refuserCarClos();
  }

  // 2. Contrôler chaque champ.
  const erreurs = verifier(valeurs);
  if (Object.keys(erreurs).length > 0) {
    return refuser(erreurs);
  }

  // 3. Enregistrer l'inscription dans Supabase.
  const { id, codeErreur } = await enregistrer(valeurs);
  if (codeErreur === "23505") {
    // 23505 : code de la base quand l'e-mail existe déjà.
    return refuser({ email: "Cette adresse est déjà inscrite." });
  }
  if (codeErreur === CODE_COMPLET) {
    // La dernière place vient d'être prise par quelqu'un d'autre.
    return refuserCarClos();
  }
  if (!id) {
    return refuser(
      {},
      "Votre inscription n'a pas pu être enregistrée. Veuillez réessayer dans quelques minutes.",
    );
  }

  // 4. Envoyer l'e-mail de confirmation. Un échec n'annule pas l'inscription.
  const destinataire = valeurs.email.toLowerCase();
  const envoi = await envoyerEmail(
    "confirmation",
    id,
    destinataire,
    modeleConfirmation({
      prenom: valeurs.prenom,
      nomGalette: valeurs.nomGalette,
      garniture:
        garnitures.find((g) => g.valeur === valeurs.garniture)?.texte ??
        valeurs.garniture,
      destinataire,
    }),
  );

  // 5. Garder le prénom, la galette et le résultat de l'envoi 10 minutes pour la page de confirmation.
  // Un cookie évite d'afficher le prénom dans l'adresse de la page.
  (await cookies()).set(
    "inscription",
    JSON.stringify({
      prenom: valeurs.prenom,
      nomGalette: valeurs.nomGalette,
      envoi,
    }),
    {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 600,
      path: "/merci",
    },
  );
  redirect("/merci");
}

const CODE_COMPLET = "complet";

// Renvoie le numéro de l'inscription, ou un code d'erreur.
async function enregistrer(
  valeurs: Valeurs,
): Promise<{ id?: string; codeErreur?: string }> {
  try {
    const { data, error } = await connexionBase()
      .from("participants")
      .insert({
        prenom: valeurs.prenom,
        nom: valeurs.nom,
        email: valeurs.email.toLowerCase(),
        telephone: normaliserTelephone(valeurs.telephone),
        nom_galette: valeurs.nomGalette,
        garniture: valeurs.garniture,
        accepte_reglement: valeurs.reglement,
        est_mineur: valeurs.mineur,
        // Rien n'est gardé sur le parent si la personne est majeure.
        parent_nom: valeurs.mineur ? valeurs.parentNom : null,
        parent_email: valeurs.mineur ? valeurs.parentEmail.toLowerCase() : null,
        autorisation_parentale: valeurs.mineur && valeurs.autorisation,
      })
      .select("id")
      .single();
    if (!error) return { id: data.id };
    // Message envoyé par la base (voir supabase/limite-places.sql).
    if (error.message === "CONCOURS_COMPLET") {
      return { codeErreur: CODE_COMPLET };
    }
    if (error.code !== "23505") {
      console.error("Inscription non enregistrée :", error.code, error.message);
    }
    return { codeErreur: error.code || "inconnu" };
  } catch (erreur) {
    console.error(
      "Inscription non enregistrée :",
      erreur instanceof Error ? erreur.message : "erreur inconnue",
    );
    return { codeErreur: "inconnu" };
  }
}
