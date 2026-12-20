// Modèle de l'e-mail de confirmation (US11, modèle M1).
// Les messageries ne lisent pas les styles du site : les couleurs du design
// system sont donc écrites directement dans le modèle.
import { boutique, concours, deroule } from "@/lib/concours";

const couleurs = {
  creme: "#FBF6EC",
  farine: "#FFFFFF",
  pate: "#F3E6CF",
  texte: "#3B2A1A",
  texteDoux: "#6B5744",
};

export type Email = { sujet: string; html: string; texte: string };

export function modeleConfirmation({
  prenom,
  nomGalette,
  garniture,
  destinataire,
}: {
  prenom: string;
  nomGalette: string;
  garniture: string; // Le texte affiché, par exemple « Frangipane ».
  destinataire: string;
}): Email {
  const modeTest = `Mode test : cet e-mail était destiné à ${destinataire}. Il est envoyé uniquement à l'adresse de la développeuse.`;
  const merci = `Merci ${prenom}, c'est noté !`;
  const fictif =
    "Projet d'école : ce concours, l'adresse et le contact sont fictifs.";
  const lieu = `${boutique.nom}, ${boutique.adresse}`;

  const texte = [
    modeTest,
    merci,
    "Votre inscription au concours de galettes des rois est confirmée.",
    `Votre galette : ${nomGalette}\nGarniture : ${garniture}`,
    `${concours.date}\n${deroule.map((e) => `${e.heure} : ${e.titre}`).join("\n")}`,
    `Lieu : ${lieu}`,
    `Une question ou un empêchement ? ${boutique.email} ou ${boutique.telephone}`,
    fictif,
  ].join("\n\n");

  const titre =
    "margin:0 0 12px;font-family:Fraunces,Georgia,serif;font-weight:600;line-height:1.2;";
  const petit = `margin:0;font-size:14px;color:${couleurs.texteDoux};`;
  const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Votre inscription est confirmée</title>
</head>
<body style="margin:0;padding:0;background:${couleurs.creme};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${couleurs.creme};">
<tr><td align="center" style="padding:24px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:Inter,Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:${couleurs.texte};word-break:break-word;">
<tr><td style="padding:12px 16px;background:${couleurs.pate};border-radius:12px;font-size:14px;">${proteger(modeTest)}</td></tr>
<tr><td style="height:16px;"></td></tr>
<tr><td style="padding:24px;background:${couleurs.farine};border-radius:16px;">
<p style="margin:0 0 16px;font-weight:600;">${proteger(boutique.nom)}</p>
<h1 style="${titre}font-size:28px;">${proteger(merci)}</h1>
<p style="margin:0 0 16px;">Votre inscription au concours de galettes des rois est confirmée.</p>
<p style="margin:0 0 24px;">Votre galette : <strong>${proteger(nomGalette)}</strong><br>Garniture : ${proteger(garniture)}</p>
<h2 style="${titre}font-size:20px;">${proteger(concours.date)}</h2>
<p style="margin:0 0 16px;">${deroule
    .map((e) => `<strong>${proteger(e.heure)}</strong> : ${proteger(e.titre)}`)
    .join("<br>")}</p>
<p style="margin:0 0 24px;">Lieu : ${proteger(lieu)}</p>
<p style="margin:0;">Une question ou un empêchement ? Écrivez à ${proteger(boutique.email)} ou appelez le ${proteger(boutique.telephone)}.</p>
</td></tr>
<tr><td style="padding:16px;"><p style="${petit}">${proteger(fictif)}</p></td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;

  return { sujet: "[Test] Votre inscription est confirmée", html, texte };
}

// Un texte saisi par un visiteur ne doit jamais être lu comme du code.
function proteger(texte: string) {
  return texte
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
