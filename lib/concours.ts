// Toutes les informations du concours sont réunies ici.
// Pour changer un texte, une date ou un prix, modifiez ce fichier :
// la page d'accueil se met à jour toute seule.
// Source : docs/01-note-de-cadrage.md

export const concours = {
  date: "Samedi 9 janvier",
  horaires: "De 10 h à 17 h",
  cloture: "dimanche 3 janvier à minuit",
  // Instant exact de la clôture : fin du dimanche 3 janvier 2027, heure de Paris.
  dateLimite: "2027-01-04T00:00:00+01:00",
  placesMax: 30, // À changer aussi dans supabase/limite-places.sql
};

// Coordonnées fictives (projet de formation).
export const boutique = {
  nom: "Le Four du Canal",
  adresse: "12 quai du Canal",
  email: "contact@lefourducanal.example",
  telephone: "01 99 00 12 34",
};

// Repris dans la FAQ et dans l'e-mail de rappel.
export const conseilTransport =
  "Apportez-la déjà cuite, à plat dans une boîte fermée. Le dépôt se fait à la boutique, à 10 h.";

export const deroule = [
  {
    heure: "10 h",
    titre: "Dépôt des galettes",
    texte:
      "Apportez votre galette à la boutique : le jury la goûtera sans connaître votre nom.",
  },
  {
    heure: "14 h",
    titre: "Dégustation du jury",
    texte: "Nos trois jurés goûtent et notent chaque galette à l'aveugle.",
  },
  {
    heure: "17 h",
    titre: "Résultats",
    texte: "Nous annonçons le classement et remettons les prix.",
  },
];

export const criteres = [
  "Goût",
  "Feuilletage et cuisson",
  "Aspect visuel",
  "Originalité",
];

export const jury = [
  {
    nom: "La pâtissière du Four du Canal",
    role: "Présidente du jury",
  },
  {
    nom: "Le chef d'un restaurant gastronomique voisin",
    role: "Il accueille les cours de pâtisserie à gagner",
  },
  {
    nom: "Un client fidèle",
    role: "Le palais des habitués",
  },
];

export const prix = [
  {
    rang: "1er prix",
    texte:
      "Un cours de pâtisserie dans le restaurant du chef, un repas pour deux et la fève d'or.",
  },
  {
    rang: "2e prix",
    texte: "Un cours de pâtisserie dans le restaurant du chef.",
  },
  {
    rang: "3e prix",
    texte: "Des bons d'achat au Four du Canal.",
  },
];

export const faq = [
  {
    question: "Les mineurs peuvent-ils participer ?",
    reponse:
      "Oui, avec l'autorisation d'un parent. Son nom et son e-mail seront demandés à l'inscription.",
  },
  {
    question: "Faut-il une garniture classique ?",
    reponse:
      "Non : frangipane, pomme ou toute autre création. L'originalité est même notée !",
  },
  {
    question: "Comment transporter ma galette ?",
    reponse: conseilTransport,
  },
  {
    question: "L'inscription est-elle payante ?",
    reponse:
      "Non, elle est gratuite. Le concours est réservé aux amateurs, avec une seule galette par personne.",
  },
  {
    question: "Comment me désinscrire ?",
    reponse: `La désinscription ne se fait pas en ligne : contactez la boutique par e-mail (${boutique.email}) pour libérer votre place.`,
  },
];
