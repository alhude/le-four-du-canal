// Règles de contrôle du formulaire d'inscription (US3 et US4).

export const garnitures = [
  { valeur: "frangipane", texte: "Frangipane" },
  { valeur: "pomme", texte: "Pomme" },
  { valeur: "autre", texte: "Autre" },
];

export type Valeurs = {
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  nomGalette: string;
  garniture: string;
  mineur: boolean;
  parentNom: string;
  parentEmail: string;
  autorisation: boolean;
  reglement: boolean;
};

// Un message d'erreur par champ, seulement pour les champs à corriger.
export type Erreurs = Partial<Record<keyof Valeurs, string>>;

export const valeursVides: Valeurs = {
  prenom: "",
  nom: "",
  email: "",
  telephone: "",
  nomGalette: "",
  garniture: "",
  mineur: false,
  parentNom: "",
  parentEmail: "",
  autorisation: false,
  reglement: false,
};

const LONGUEUR_MAX = 80;
const MESSAGE_EMAIL = "Veuillez saisir un e-mail valide (ex. : nom@exemple.fr).";

function emailValide(email: string) {
  return (
    email.length <= 254 && /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email)
  );
}

export function lireFormulaire(donnees: FormData): Valeurs {
  const texte = (nom: string) => {
    const valeur = donnees.get(nom);
    return typeof valeur === "string" ? valeur.trim() : "";
  };
  return {
    prenom: texte("prenom"),
    nom: texte("nom"),
    email: texte("email"),
    telephone: texte("telephone"),
    nomGalette: texte("nomGalette"),
    garniture: texte("garniture"),
    mineur: donnees.get("mineur") === "oui",
    parentNom: texte("parentNom"),
    parentEmail: texte("parentEmail"),
    autorisation: donnees.get("autorisation") === "oui",
    reglement: donnees.get("reglement") === "oui",
  };
}

// « 06 12 34 56 78 » ou « +33 6 12 34 56 78 » deviennent « 0612345678 ».
export function normaliserTelephone(telephone: string) {
  return telephone.replace(/[\s.-]/g, "").replace(/^(\+33|0033)/, "0");
}

export function verifier(valeurs: Valeurs): Erreurs {
  const erreurs: Erreurs = {};

  const textes: ["prenom" | "nom" | "nomGalette" | "parentNom", string][] = [
    ["prenom", "Veuillez saisir votre prénom."],
    ["nom", "Veuillez saisir votre nom."],
    ["nomGalette", "Veuillez donner un nom à votre galette."],
  ];
  // Les champs du parent ne comptent que si la case « moins de 18 ans » est cochée.
  if (valeurs.mineur) {
    textes.push(["parentNom", "Veuillez saisir le nom d'un parent."]);
    if (!emailValide(valeurs.parentEmail)) {
      erreurs.parentEmail = MESSAGE_EMAIL;
    }
    if (!valeurs.autorisation) {
      erreurs.autorisation = "L'autorisation d'un parent est obligatoire.";
    }
  }
  for (const [champ, message] of textes) {
    if (!valeurs[champ]) {
      erreurs[champ] = message;
    } else if (valeurs[champ].length > LONGUEUR_MAX) {
      erreurs[champ] = `Veuillez ne pas dépasser ${LONGUEUR_MAX} caractères.`;
    }
  }

  if (!emailValide(valeurs.email)) {
    erreurs.email = MESSAGE_EMAIL;
  }
  if (!/^0[1-9]\d{8}$/.test(normaliserTelephone(valeurs.telephone))) {
    erreurs.telephone =
      "Veuillez saisir un numéro français à 10 chiffres (ex. : 06 12 34 56 78).";
  }
  if (!garnitures.some((g) => g.valeur === valeurs.garniture)) {
    erreurs.garniture = "Veuillez choisir une garniture.";
  }
  if (!valeurs.reglement) {
    erreurs.reglement = "Veuillez accepter le règlement pour vous inscrire.";
  }
  return erreurs;
}
