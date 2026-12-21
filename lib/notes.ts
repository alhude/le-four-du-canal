// Règles de saisie des notes du jury (US9).
import { criteres } from "@/lib/concours";

// « cle » : le nom utilisé dans la base (voir supabase/notes.sql).
export const juresNotes = [
  { cle: "patissiere", nom: "Pâtissière" },
  { cle: "client", nom: "Client fidèle" },
  { cle: "chef", nom: "Chef" },
] as const;

// Même ordre que la liste « criteres » de lib/concours.ts.
const clesCriteres = ["gout", "feuilletage", "visuel", "originalite"] as const;
export const criteresNotes = clesCriteres.map((cle, i) => ({
  cle,
  nom: criteres[i],
}));

export const NOTES_PAR_GALETTE = juresNotes.length * criteresNotes.length; // 12

// Une ligne de la table « notes ».
export type LigneNotes = {
  participant_id: string;
  jure: string;
} & Record<(typeof clesCriteres)[number], number | null>;

// Saisie et messages d'erreur, rangés par champ (ex. : « chef-gout »).
export type SaisieNotes = Record<string, string>;

export function nomChamp(jure: string, critere: string) {
  return `${jure}-${critere}`;
}

export function compterNotes(lignes: LigneNotes[]) {
  return lignes.reduce(
    (total, ligne) =>
      total + criteresNotes.filter(({ cle }) => ligne[cle] !== null).length,
    0,
  );
}

// Les notes de la base, prêtes à être affichées dans la grille.
export function versSaisie(lignes: LigneNotes[]): SaisieNotes {
  const saisie: SaisieNotes = {};
  for (const ligne of lignes) {
    for (const { cle } of criteresNotes) {
      saisie[nomChamp(ligne.jure, cle)] = ligne[cle]?.toString() ?? "";
    }
  }
  return saisie;
}

// Contrôle les 12 champs et prépare les 3 lignes à enregistrer.
export function verifierNotes(participantId: string, donnees: FormData) {
  const saisie: SaisieNotes = {};
  const erreurs: SaisieNotes = {};
  const lignes = juresNotes.map((jure) => {
    const ligne: LigneNotes = {
      participant_id: participantId,
      jure: jure.cle,
      gout: null,
      feuilletage: null,
      visuel: null,
      originalite: null,
    };
    for (const { cle } of criteresNotes) {
      const champ = nomChamp(jure.cle, cle);
      const texte = String(donnees.get(champ) ?? "").trim();
      saisie[champ] = texte;
      if (texte === "") continue; // Case vide : pas encore noté.
      if (/^\d+[.,]\d+$/.test(texte)) {
        erreurs[champ] = "Note entière uniquement (ex. : 7)";
      } else if (!/^\d+$/.test(texte) || Number(texte) > 10) {
        erreurs[champ] = "Note entre 0 et 10";
      } else {
        ligne[cle] = Number(texte);
      }
    }
    return ligne;
  });
  return { saisie, erreurs, lignes };
}

// État des notes d'une galette, pour le filtre de la liste (US15).
// Une galette pas encore déposée n'a aucune note : elle est « non notée ».
export type EtatNotes = "completes" | "partielles" | "aucune";

export function etatNotes(nombreDeNotes: number): EtatNotes {
  if (nombreDeNotes >= NOTES_PAR_GALETTE) return "completes";
  if (nombreDeNotes > 0) return "partielles";
  return "aucune";
}
