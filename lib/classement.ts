// Calcul du classement (US10).
import {
  compterNotes,
  criteresNotes,
  juresNotes,
  NOTES_PAR_GALETTE,
  type LigneNotes,
} from "@/lib/notes";

export type Galette = {
  id: string;
  prenom: string;
  nom: string;
  nom_galette: string;
  galette_deposee: boolean;
};

export type GaletteClassee = {
  galette: Galette;
  rang: number;
  exAequo: boolean;
  moyennes: number[]; // Une par critère, dans l'ordre de criteresNotes.
  total: number; // Sur 40.
};

export type GaletteNonClassee = { galette: Galette; raison: string };

export function calculerClassement(galettes: Galette[], notes: LigneNotes[]) {
  const nonClassees: GaletteNonClassee[] = [];
  const completes: { galette: Galette; sommes: number[]; somme: number }[] = [];

  for (const galette of galettes) {
    const lignes = notes.filter((n) => n.participant_id === galette.id);
    const nombre = compterNotes(lignes);
    if (!galette.galette_deposee) {
      nonClassees.push({ galette, raison: "Non déposée" });
    } else if (nombre < NOTES_PAR_GALETTE) {
      nonClassees.push({
        galette,
        raison: `${nombre} / ${NOTES_PAR_GALETTE} notes`,
      });
    } else {
      // Pour chaque critère, la somme des notes des 3 jurés.
      const sommes = criteresNotes.map(({ cle }) =>
        lignes.reduce((total, ligne) => total + (ligne[cle] ?? 0), 0),
      );
      const somme = sommes.reduce((a, b) => a + b, 0);
      completes.push({ galette, sommes, somme });
    }
  }

  // On compare les sommes, qui sont des nombres entiers : aucun arrondi ne
  // peut créer une fausse égalité. La division par 3 vient seulement après.
  const gout = criteresNotes.findIndex(({ cle }) => cle === "gout");
  completes.sort(
    (a, b) => b.somme - a.somme || b.sommes[gout] - a.sommes[gout],
  );

  const classees: GaletteClassee[] = completes.map((c) => {
    // Même total et même goût : égalité parfaite, donc même rang.
    const memeResultat = (autre: typeof c) =>
      autre.somme === c.somme && autre.sommes[gout] === c.sommes[gout];
    return {
      galette: c.galette,
      rang: completes.findIndex(memeResultat) + 1,
      exAequo: completes.filter(memeResultat).length > 1,
      moyennes: c.sommes.map((s) => s / juresNotes.length),
      total: c.somme / juresNotes.length,
    };
  });

  // Provisoire : une galette déposée attend encore des notes.
  const provisoire = nonClassees.some((n) => n.galette.galette_deposee);
  return { classees, nonClassees, provisoire };
}
