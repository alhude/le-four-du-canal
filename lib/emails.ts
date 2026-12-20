import "server-only"; // La clé Resend ne doit jamais arriver dans le navigateur.
import { Resend } from "resend";
import type { Email } from "@/lib/modele-confirmation";
import { exigerOrganisatrice } from "@/lib/session";
import { connexionBase } from "@/lib/supabase";

export type TypeEmail = "confirmation" | "rappel" | "resultats";
export type StatutEnvoi = "envoye" | "erreur";

export function emailsConfigures() {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_TEST);
}

// Envoie un e-mail, puis note le résultat dans l'historique.
// Ne provoque jamais d'erreur : l'inscription reste valable en cas d'échec.
// Mode test : tout part vers EMAIL_TEST, jamais vers le participant.
export async function envoyerEmail(
  type: TypeEmail,
  participantId: string,
  destinataire: string,
  email: Email,
): Promise<StatutEnvoi> {
  const erreur = await envoyer(email);
  const statut: StatutEnvoi = erreur ? "erreur" : "envoye";
  if (erreur) console.error("E-mail non envoyé :", erreur);

  try {
    const { error } = await connexionBase()
      .from("envois_email")
      .insert({
        participant_id: participantId,
        type,
        destinataire,
        statut,
        erreur,
      })
      .abortSignal(AbortSignal.timeout(5000));
    if (error) {
      console.error("Envoi non noté :", error.code, error.message);
    }
  } catch (e) {
    console.error(
      "Envoi non noté :",
      e instanceof Error ? e.message : "erreur inconnue",
    );
  }
  return statut;
}

// Renvoie null si Resend a accepté l'e-mail, sinon la raison de l'échec.
async function envoyer(email: Email): Promise<string | null> {
  const cle = process.env.RESEND_API_KEY;
  const adresse = process.env.EMAIL_TEST;
  if (!cle || !adresse) return "RESEND_API_KEY ou EMAIL_TEST n'est pas réglé.";
  try {
    const { error } = await new Resend(cle).emails.send(
      {
        // Adresse d'envoi fournie par Resend pour les essais.
        from: "Le Four du Canal <onboarding@resend.dev>",
        to: adresse,
        subject: email.sujet,
        html: email.html,
        text: email.texte,
      },
      { signal: AbortSignal.timeout(8000) }, // 8 secondes au maximum.
    );
    return error ? `${error.name} : ${error.message}` : null;
  } catch (e) {
    return e instanceof Error ? e.message : "Erreur inconnue.";
  }
}

export type Envoi = {
  id: string;
  type: TypeEmail;
  destinataire: string;
  statut: StatutEnvoi;
  erreur: string | null;
  envoye_le: string;
  participants: { prenom: string; nom: string };
};

// Les 100 derniers envois. Renvoie null si la base n'a pas répondu.
export async function lireEnvois(): Promise<Envoi[] | null> {
  await exigerOrganisatrice();
  try {
    const { data, error } = await connexionBase()
      .from("envois_email")
      // Le nom est lu dans la table « participants », liée à l'envoi.
      .select(
        "id, type, destinataire, statut, erreur, envoye_le, participants (prenom, nom)",
      )
      .order("envoye_le", { ascending: false })
      .limit(100)
      .abortSignal(AbortSignal.timeout(5000)) // 5 secondes au maximum.
      .overrideTypes<Envoi[], { merge: false }>();
    if (error) {
      console.error("Envois non lus :", error.code, error.message);
      return null;
    }
    return data;
  } catch (e) {
    console.error(
      "Envois non lus :",
      e instanceof Error ? e.message : "erreur inconnue",
    );
    return null;
  }
}
