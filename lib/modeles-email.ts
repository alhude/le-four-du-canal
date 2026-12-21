// Modèles des e-mails du concours (US11 à US13, modèles M1 à M3).
// Les messageries ne lisent pas les styles du site : les couleurs du design
// system sont donc écrites directement dans les modèles.
import {
  boutique,
  concours,
  conseilTransport,
  deroule,
  prix,
} from "@/lib/concours";

const couleurs = {
  creme: "#FBF6EC",
  farine: "#FFFFFF",
  pate: "#F3E6CF",
  texte: "#3B2A1A",
  texteDoux: "#6B5744",
  nuit: "#1F1813", // Brun nuit : en-tête de l'e-mail
  dore: "#C9962B", // Sur-titre sur le brun nuit
};

export type Email = { sujet: string; html: string; texte: string };

// Un bloc de l'e-mail : un titre ou un paragraphe, dont les lignes sont
// séparées par des retours à la ligne. « gras » : texte du début mis en gras.
type Bloc =
  | { titre: string; niveau?: 1 | 2 }
  | { lignes: { gras?: string; texte: string }[] };

const titre =
  "margin:0 0 12px;font-family:Anton,Impact,'Arial Narrow',Arial,sans-serif;font-weight:400;text-transform:uppercase;letter-spacing:0.01em;line-height:1.1;";

// Mise en page commune : bandeau du mode test, en-tête brun nuit,
// carte blanche, mention fictive.
// Titres : Anton en majuscules. Beaucoup de messageries ne chargent pas les
// polices web : elles affichent alors Impact, Arial Narrow ou Arial.
function composer(
  sujet: string,
  destinataire: string,
  blocs: Bloc[],
  question = "Une question ou un empêchement ?",
): Email {
  const modeTest = `Mode test : cet e-mail était destiné à ${destinataire}. Il est envoyé uniquement à l'adresse de la développeuse.`;
  const fictif =
    "Projet d'école : ce concours, l'adresse et le contact sont fictifs.";
  const contact = `${question} Écrivez à ${boutique.email} ou appelez le ${boutique.telephone}.`;
  const tous: Bloc[] = [...blocs, { lignes: [{ texte: contact }] }];

  const texte = [
    modeTest,
    ...tous.map((b) =>
      "titre" in b
        ? b.titre
        : b.lignes
            .map((l) => (l.gras ? `${l.gras} ${l.texte}` : l.texte))
            .join("\n"),
    ),
    fictif,
  ].join("\n\n");

  const corps = tous
    .map((b) =>
      "titre" in b
        ? `<h${b.niveau ?? 2} style="${titre}font-size:${b.niveau === 1 ? 32 : 22}px;">${proteger(b.titre)}</h${b.niveau ?? 2}>`
        : `<p style="margin:0 0 16px;">${b.lignes
            .map(
              (l) =>
                (l.gras ? `<strong>${proteger(l.gras)}</strong> ` : "") +
                proteger(l.texte),
            )
            .join("<br>")}</p>`,
    )
    .join("\n");

  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${proteger(sujet)}</title>
</head>
<body style="margin:0;padding:0;background:${couleurs.creme};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${couleurs.creme};">
<tr><td align="center" style="padding:24px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:Inter,Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:${couleurs.texte};word-break:break-word;">
<tr><td style="padding:12px 16px;background:${couleurs.pate};border-radius:12px;font-size:14px;">${proteger(modeTest)}</td></tr>
<tr><td style="height:16px;"></td></tr>
<tr><td style="padding:20px 24px;background:${couleurs.nuit};border-radius:20px 20px 0 0;">
<p style="margin:0;font-size:14px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:${couleurs.dore};">Concours de galettes des rois</p>
<p style="margin:4px 0 0;font-size:18px;font-weight:600;color:#FFFFFF;">${proteger(boutique.nom)}</p>
</td></tr>
<tr><td style="padding:24px 24px 8px;background:${couleurs.farine};border-radius:0 0 20px 20px;">
${corps}
</td></tr>
<tr><td style="padding:16px;"><p style="margin:0;font-size:14px;color:${couleurs.texteDoux};">${proteger(fictif)}</p></td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  return { sujet: `[Test] ${sujet}`, html, texte };
}

const lieu = `${boutique.nom}, ${boutique.adresse}`;

/* ---------- M1 : confirmation d'inscription ---------- */

export function modeleConfirmation(p: {
  prenom: string;
  nomGalette: string;
  garniture: string; // Le texte affiché, par exemple « Frangipane ».
  destinataire: string;
}): Email {
  return composer("Votre inscription est confirmée", p.destinataire, [
    { titre: `Merci ${p.prenom}, c'est noté !`, niveau: 1 },
    {
      lignes: [
        {
          texte:
            "Votre inscription au concours de galettes des rois est confirmée.",
        },
      ],
    },
    {
      lignes: [
        { gras: "Votre galette :", texte: p.nomGalette },
        { gras: "Garniture :", texte: p.garniture },
      ],
    },
    { titre: concours.date },
    { lignes: deroule.map((e) => ({ gras: `${e.heure} :`, texte: e.titre })) },
    { lignes: [{ gras: "Lieu :", texte: lieu }] },
  ]);
}

/* ---------- M2 : rappel ---------- */

export function modeleRappel(p: {
  prenom: string;
  nomGalette: string;
  destinataire: string;
}): Email {
  return composer(
    `Rappel : le concours, c'est le ${concours.date.toLowerCase()}`,
    p.destinataire,
    [
      { titre: `${p.prenom}, à vos fourneaux !`, niveau: 1 },
      {
        lignes: [
          {
            texte: `Le concours de galettes des rois a lieu le ${concours.date.toLowerCase()}. Nous attendons votre galette « ${p.nomGalette} ».`,
          },
        ],
      },
      { titre: "Dépôt de votre galette à 10 h" },
      { lignes: [{ texte: conseilTransport }] },
      { lignes: [{ gras: "Lieu :", texte: lieu }] },
      { titre: "Le programme" },
      {
        lignes: deroule.map((e) => ({ gras: `${e.heure} :`, texte: e.titre })),
      },
    ],
  );
}

/* ---------- M3 : résultats ---------- */

export type Laureat = {
  rang: number;
  exAequo: boolean;
  nomGalette: string;
  nom: string; // Prénom et nom.
};

// « feminin » : pour accorder avec « galette » (« classée 1re »).
export function texteRang(rang: number, exAequo: boolean, feminin = false) {
  const premier = feminin ? "1re" : "1er";
  return `${rang === 1 ? premier : `${rang}e`}${exAequo ? " ex æquo" : ""}`;
}

export function modeleResultats(p: {
  prenom: string;
  nomGalette: string;
  destinataire: string;
  podium: Laureat[];
  // Rang du participant, ou null si sa galette n'est pas classée.
  resultat: { rang: number; exAequo: boolean; sur: number } | null;
}): Email {
  const personnel = p.resultat
    ? `Votre galette « ${p.nomGalette} » est classée ${texteRang(p.resultat.rang, p.resultat.exAequo, true)} sur ${p.resultat.sur}.`
    : `Votre galette « ${p.nomGalette} » n'a pas été déposée : elle n'est donc pas classée.`;
  const prixGagne =
    p.resultat && p.resultat.rang <= prix.length
      ? p.resultat.exAequo
        ? "Félicitations ! Votre galette est sur le podium : l'attribution des prix entre les ex æquo est décidée avec le jury."
        : `Félicitations ! Vous gagnez le ${prix[p.resultat.rang - 1].rang} : ${prix[p.resultat.rang - 1].texte}`
      : null;

  return composer(
    "Les résultats du concours",
    p.destinataire,
    [
      { titre: `${p.prenom}, voici les résultats !`, niveau: 1 },
      { lignes: [{ texte: personnel }] },
      ...(prixGagne ? [{ lignes: [{ texte: prixGagne }] }] : []),
      { titre: "Le podium" },
      {
        lignes: p.podium.map((l) => ({
          gras: `${texteRang(l.rang, l.exAequo)} :`,
          texte: `« ${l.nomGalette} », de ${l.nom}`, // Sans les prix.
        })),
      },
      {
        lignes: [
          {
            texte:
              "Merci à toutes et à tous pour votre participation, et à l'année prochaine !",
          },
        ],
      },
    ],
    "Une question ?",
  );
}

// Un texte saisi par un visiteur ne doit jamais être lu comme du code.
function proteger(texte: string) {
  return texte
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
