import "server-only";
import { exigerOrganisatrice } from "@/lib/session";
import { connexionBase } from "@/lib/supabase";

export type Participant = {
  id: string;
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  nom_galette: string;
  garniture: string;
  est_mineur: boolean;
  parent_nom: string | null;
  parent_email: string | null;
  galette_deposee: boolean;
  cree_le: string;
};

// Renvoie null si la base n'a pas répondu.
export async function lireParticipants(): Promise<Participant[] | null> {
  await exigerOrganisatrice(); // Données personnelles : jamais sans connexion.
  try {
    const { data, error } = await connexionBase()
      .from("participants")
      .select(
        "id, prenom, nom, email, telephone, nom_galette, garniture, est_mineur, parent_nom, parent_email, galette_deposee, cree_le",
      )
      .order("cree_le", { ascending: false })
      .abortSignal(AbortSignal.timeout(5000)) // 5 secondes au maximum.
      .overrideTypes<Participant[], { merge: false }>();
    if (error) {
      console.error("Participants non lus :", error.code, error.message);
      return null;
    }
    return data;
  } catch (erreur) {
    console.error(
      "Participants non lus :",
      erreur instanceof Error ? erreur.message : "erreur inconnue",
    );
    return null;
  }
}
