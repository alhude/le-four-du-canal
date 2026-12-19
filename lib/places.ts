import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { concours } from "@/lib/concours";
import { connexionBase } from "@/lib/supabase";

export type EtatInscriptions = {
  statut: "ouvert" | "complet" | "date-depassee";
  // null : la base n'a pas répondu, le nombre est inconnu.
  placesRestantes: number | null;
};

// « cache » : une seule lecture de la base par visite, même si
// plusieurs endroits de la page ont besoin du résultat.
export const lireEtatInscriptions = cache(
  async (): Promise<EtatInscriptions> => {
    await connection(); // Calcul refait à chaque visite.
    const inscrits = await compterInscrits();
    const placesRestantes =
      inscrits === null ? null : Math.max(0, concours.placesMax - inscrits);

    if (Date.now() >= new Date(concours.dateLimite).getTime()) {
      return { statut: "date-depassee", placesRestantes };
    }
    if (placesRestantes === 0) {
      return { statut: "complet", placesRestantes };
    }
    return { statut: "ouvert", placesRestantes };
  },
);

async function compterInscrits(): Promise<number | null> {
  try {
    const { count, error } = await connexionBase()
      .from("participants")
      .select("id", { count: "exact", head: true })
      .abortSignal(AbortSignal.timeout(5000)); // 5 secondes au maximum.
    if (error || count === null) {
      console.error("Places non lues :", error?.code, error?.message);
      return null;
    }
    return count;
  } catch (erreur) {
    console.error(
      "Places non lues :",
      erreur instanceof Error ? erreur.message : "erreur inconnue",
    );
    return null;
  }
}
