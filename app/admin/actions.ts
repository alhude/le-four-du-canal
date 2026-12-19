"use server"; // Ce code s'exécute sur le serveur, jamais dans le navigateur.

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { compteConfigure, estOrganisatrice } from "@/lib/compte";
import { exigerOrganisatrice, ouvrirComptes } from "@/lib/session";
import { connexionBase } from "@/lib/supabase";

/* ---------- Connexion (US7) ---------- */

export type EtatConnexion = {
  essai: number; // Change à chaque refus, pour réafficher l'e-mail saisi.
  email: string;
  erreurs: { email?: string; motDePasse?: string };
  messageGeneral?: string;
};

export async function seConnecter(
  etat: EtatConnexion,
  donnees: FormData,
): Promise<EtatConnexion> {
  const email = String(donnees.get("email") ?? "").trim();
  // Le mot de passe n'est jamais renvoyé au navigateur.
  const motDePasse = String(donnees.get("motDePasse") ?? "");
  const refuser = (
    messageGeneral?: string,
    erreurs: EtatConnexion["erreurs"] = {},
  ) => ({ essai: etat.essai + 1, email, erreurs, messageGeneral });

  const erreurs: EtatConnexion["erreurs"] = {};
  if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
    erreurs.email = "Veuillez saisir votre e-mail.";
  }
  if (!motDePasse) {
    erreurs.motDePasse = "Veuillez saisir votre mot de passe.";
  }
  if (Object.keys(erreurs).length > 0) return refuser(undefined, erreurs);

  if (!compteConfigure()) {
    console.error(
      "Connexion impossible : SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY ou ORGANISATRICE_EMAIL manque.",
    );
    return refuser("La connexion n'est pas encore configurée sur ce site.");
  }

  // Même message dans les deux cas, pour ne pas révéler quel e-mail est le bon.
  const MAUVAIS = "E-mail ou mot de passe incorrect.";
  if (!estOrganisatrice(email)) return refuser(MAUVAIS);

  const { error } = await (
    await ouvrirComptes()
  ).auth.signInWithPassword({ email, password: motDePasse });
  if (error) {
    if (error.code === "invalid_credentials") return refuser(MAUVAIS);
    console.error("Connexion refusée :", error.code, error.message);
    return refuser(
      error.status === 429
        ? "Trop d'essais. Veuillez patienter quelques minutes."
        : "La connexion est momentanément impossible. Veuillez réessayer dans quelques minutes.",
    );
  }
  redirect("/admin");
}

export async function seDeconnecter() {
  if (compteConfigure()) {
    const { error } = await (
      await ouvrirComptes()
    ).auth.signOut({ scope: "local" });
    if (error) console.error("Déconnexion :", error.code, error.message);
  }
  // Même si Supabase ne répond pas, on efface la connexion de ce navigateur.
  const boite = await cookies();
  for (const { name } of boite.getAll()) {
    if (name.startsWith("sb-")) boite.delete(name);
  }
  redirect("/admin/connexion");
}

/* ---------- Participants (US8) ---------- */

export type EtatAction = { erreur?: string };

const INTROUVABLE =
  "Ce participant n'est plus dans la liste. Veuillez recharger la page.";
const ECHEC =
  "La modification n'a pas été enregistrée. Veuillez réessayer dans quelques minutes.";

export async function changerDepot(
  id: string,
  deposee: boolean,
): Promise<EtatAction> {
  await exigerOrganisatrice();
  if (!idValide(id) || typeof deposee !== "boolean") {
    return { erreur: INTROUVABLE };
  }
  const { data, error } = await connexionBase()
    .from("participants")
    .update({ galette_deposee: deposee })
    .eq("id", id)
    .select("id");
  return conclure(data, error);
}

export async function supprimerParticipant(id: string): Promise<EtatAction> {
  await exigerOrganisatrice();
  if (!idValide(id)) return { erreur: INTROUVABLE };
  const { data, error } = await connexionBase()
    .from("participants")
    .delete()
    .eq("id", id)
    .select("id");
  return conclure(data, error);
}

function idValide(id: unknown) {
  return typeof id === "string" && /^[0-9a-f-]{36}$/i.test(id);
}

// N'annonce une réussite que si la base a vraiment modifié une ligne.
function conclure(
  lignes: { id: string }[] | null,
  error: { code: string; message: string } | null,
): EtatAction {
  if (error) {
    console.error("Participant non modifié :", error.code, error.message);
    return { erreur: ECHEC };
  }
  if (!lignes?.length) return { erreur: INTROUVABLE };
  refresh(); // Réaffiche la liste à jour.
  return {};
}
