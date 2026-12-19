"use server"; // Ce code s'exécute sur le serveur, jamais dans le navigateur.

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connexionBase } from "@/lib/supabase";
import {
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

  // 1. Contrôler chaque champ.
  const erreurs = verifier(valeurs);
  if (Object.keys(erreurs).length > 0) {
    return refuser(erreurs);
  }

  // 2. Enregistrer l'inscription dans Supabase.
  const codeErreur = await enregistrer(valeurs);
  if (codeErreur === "23505") {
    // 23505 : code de la base quand l'e-mail existe déjà.
    return refuser({ email: "Cette adresse est déjà inscrite." });
  }
  if (codeErreur) {
    return refuser(
      {},
      "Votre inscription n'a pas pu être enregistrée. Veuillez réessayer dans quelques minutes.",
    );
  }

  // 3. Garder le prénom et la galette 10 minutes pour la page de confirmation.
  // Un cookie évite d'afficher le prénom dans l'adresse de la page.
  (await cookies()).set(
    "inscription",
    JSON.stringify({ prenom: valeurs.prenom, nomGalette: valeurs.nomGalette }),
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

// Renvoie null si tout va bien, sinon un code d'erreur.
async function enregistrer(valeurs: Valeurs): Promise<string | null> {
  try {
    const { error } = await connexionBase()
      .from("participants")
      .insert({
        prenom: valeurs.prenom,
        nom: valeurs.nom,
        email: valeurs.email.toLowerCase(),
        telephone: normaliserTelephone(valeurs.telephone),
        nom_galette: valeurs.nomGalette,
        garniture: valeurs.garniture,
        accepte_reglement: valeurs.reglement,
      });
    if (!error) return null;
    if (error.code !== "23505") {
      console.error("Inscription non enregistrée :", error.code, error.message);
    }
    return error.code || "inconnu";
  } catch (erreur) {
    console.error(
      "Inscription non enregistrée :",
      erreur instanceof Error ? erreur.message : "erreur inconnue",
    );
    return "inconnu";
  }
}
