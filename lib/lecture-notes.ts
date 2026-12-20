import "server-only";
import type { LigneNotes } from "@/lib/notes";
import { exigerOrganisatrice } from "@/lib/session";
import { connexionBase } from "@/lib/supabase";

// Toutes les notes, ou celles d'un seul participant.
// Renvoie null si la base n'a pas répondu.
export async function lireNotes(
  participantId?: string,
): Promise<LigneNotes[] | null> {
  await exigerOrganisatrice();
  try {
    let demande = connexionBase()
      .from("notes")
      .select("participant_id, jure, gout, feuilletage, visuel, originalite");
    if (participantId) demande = demande.eq("participant_id", participantId);
    const { data, error } = await demande
      .abortSignal(AbortSignal.timeout(5000)) // 5 secondes au maximum.
      .overrideTypes<LigneNotes[], { merge: false }>();
    if (error) {
      console.error("Notes non lues :", error.code, error.message);
      return null;
    }
    return data;
  } catch (erreur) {
    console.error(
      "Notes non lues :",
      erreur instanceof Error ? erreur.message : "erreur inconnue",
    );
    return null;
  }
}
