# Design system — Le Four du Canal

Ambiance : **artisanale et chaleureuse, avec une touche festive pour l'Épiphanie**. Ton : vouvoiement chaleureux.

Version 2 (séance bonus 15), inspirée de la maquette `docs/design-v2.html` : titres condensés en majuscules, grand bloc d'accueil sombre, sections sombres et claires en alternance, boutons en pilule.

## Couleurs

| Rôle | Nom | Hex | Usage |
|------|-----|-----|-------|
| Fond | Crème | `#FBF6EC` | Fond des pages |
| Surface | Blanc farine | `#FFFFFF` | Cartes et formulaires |
| Surface alternative | Pâte | `#F3E6CF` | Sections alternées, FAQ, bandeaux d'info |
| Fond sombre | **Brun nuit** (nouveau) | `#1F1813` | Bloc d'accueil, sections sombres, en-tête de l'outil, pied de page |
| Surface sur fond sombre | **Brun nuit clair** (nouveau) | `#2B211A` | Cartes posées sur le brun nuit |
| Texte sur fond sombre | **Crème clair** (nouveau) | `#EFE6D8` | Texte courant sur le brun nuit (les titres y sont en blanc) |
| Accent | Doré fève | `#C9962B` | Décorations, étoiles, barre de places, sur-titres sur fond sombre |
| Bouton principal | Brun feuilletage | `#8A5A1F` | Boutons et liens sur fond clair, sur-titres sur fond clair |
| Bouton survolé | Brun cuit | `#6E4515` | Survol et appui |
| Texte | Brun foncé | `#3B2A1A` | Titres et texte courant sur fond clair |
| Texte secondaire | Brun doux | `#6B5744` | Aides, légendes, bordure des champs de formulaire |
| Bordure | Sable | `#E2D3B8` | Séparateurs et contours décoratifs (trop pâle pour les champs) |
| Succès | Vert sauge | `#3F7A4A` | Confirmation |
| Erreur | Rouge cerise | `#B3261E` | Messages d'erreur |

Règles :
- Sur fond clair, le texte est en brun foncé (ou brun doux pour les aides). Le doré n'y est jamais utilisé pour du texte.
- Sur brun nuit, le texte est en blanc ou en crème clair. Le doré fève y est permis pour du texte (sur-titres, chiffres), car le contraste est suffisant (6,6:1).
- Le brun feuilletage est **interdit sur le brun nuit** (contraste 3:1, insuffisant) : sur fond sombre, les liens sont blancs et soulignés, et les boutons passent en version claire.

Contrastes vérifiés (AA demande 4,5:1) :
- Blanc sur brun nuit : 17,5:1 · Crème clair sur brun nuit : 14,2:1 · Crème clair sur brun nuit clair : 12,7:1
- Doré fève sur brun nuit : 6,6:1 · Doré fève sur brun nuit clair : 5,9:1
- Brun nuit sur blanc (bouton clair) : 17,5:1
- Brun feuilletage sur crème : 5,5:1 · sur pâte : 4,8:1 · sur blanc : 5,9:1

## Typographie

- **Titres** : Anton (Google Fonts), graisse unique 400, **toujours en majuscules**, interligne serré (1,05). Ne jamais mettre Anton en gras.
- **Texte** : Inter (Google Fonts), graisses 400 et 600 (inchangé)
- Dans les e-mails, Anton n'est pas toujours affiché par les messageries : on prévoit le repli Impact, puis Arial Narrow, puis Arial.

| Style | Taille mobile | Taille ordinateur |
|-------|---------------|-------------------|
| H1 du bloc d'accueil | 36 px | 56 px |
| H1 des autres pages | 32 px | 44 px |
| H2 de section | 30 px | 40 px |
| H2 dans une carte ou l'outil | 26 px | 32 px |
| H3 | 20 px | 22 px |
| Sur-titre | 14 px, Inter 600, majuscules, lettres espacées | 14 px |
| Texte | 16 px | 18 px |
| Petit | 14 px | 14 px |

## Espacements et formes

- Échelle d'espacement : 4, 8, 12, 16, 24, 32, 48, 64, 96 px
- Arrondis : 8 px (champs), **pilule** (boutons et badges), 20 px (cartes), 28 px (bloc d'accueil, 22 px sur mobile)
- Ombre des cartes : `0 2px 12px rgba(59, 42, 26, 0.08)`
- Largeur maximale du contenu : 1120 px. Marges latérales sur mobile : 20 px.
- Sections : 48 px de marge haute et basse sur mobile, 96 px sur ordinateur.

## Composants

- **Bloc d'accueil sombre** : fond brun nuit, arrondi 28 px (22 px sur mobile). Sur ordinateur, le bouton « Je m'inscris » doit être visible dès l'arrivée sur la page, sans faire défiler. Sur ordinateur, texte à gauche et photo à droite ; sur mobile, photo au-dessus du texte. La photo est fondue dans le fond par un dégradé (de gauche à droite sur ordinateur, de bas en haut sur mobile).
- **Sections alternées** : les sections claires (crème ou pâte) et sombres (brun nuit) se suivent. Une section sombre a ses titres en blanc, son texte en crème clair, et ses cartes en brun nuit clair.
- **Sur-titre** : petit texte en majuscules au-dessus d'un titre de section, précédé d'un trait de 32 × 2 px. Il est doré sur fond sombre, brun feuilletage sur fond clair.
- **Boutons** : leur texte tient toujours sur une seule ligne.
- **Bouton principal** : pilule, fond brun feuilletage, texte blanc, hauteur 52 px. Il devient brun cuit au survol.
- **Bouton clair** (sur fond sombre) : pilule, fond blanc, texte brun nuit. Il devient pâte au survol.
- **Bouton secondaire** : pilule, contour brun feuilletage, fond transparent. Sur fond sombre, le contour et le texte deviennent blancs.
- **Bouton danger** (supprimer) : pilule, contour rouge cerise. Il demande toujours une confirmation.
- **Champ de formulaire** (inchangé) : libellé au-dessus (jamais seulement un texte indicatif dans le champ), hauteur 48 px, arrondi 8 px, bordure brun doux. Bordure brun feuilletage quand le champ est actif, rouge en cas d'erreur, avec le message d'erreur dessous.
- **Filtre de liste** : sur tablette et ordinateur, une rangée de boutons en pilule de 44 px de haut (le choix actif en bouton principal, les autres en bouton secondaire). Sur téléphone, une liste déroulante avec un libellé « Afficher », pour ne pas prendre trop de place.
- **Case à cocher** (inchangée) : 20 px, avec un libellé cliquable.
- **Carte** : fond blanc, arrondi 20 px, ombre légère, marge intérieure de 24 px.
- **Badge** : petite pastille arrondie (« Mineur », « Déposée », « Notée »).
- **Bandeau d'info** : fond pâte avec une icône, par exemple pour « Mode test : e-mails envoyés uniquement à la développeuse ».
- **Compteur de places** : « 12 places restantes sur 30 », avec une barre de progression dorée (fond sable sur fond clair, blanc transparent sur fond sombre).
- **En-tête de l'outil organisatrice** : bandeau brun nuit sur toute la largeur. Le contenu de l'outil (tableaux, formulaires de notes) reste sur fond clair pour la lisibilité.
- **Pied de page** : brun nuit, texte crème clair.

## Accessibilité

- Contraste minimum AA (4,5:1) pour le texte, sur fond clair comme sur fond sombre (voir les contrastes vérifiés ci-dessus).
- Zones cliquables d'au moins 44 × 44 px.
- Tous les champs ont un libellé, et les erreurs sont liées à leur champ.
- Navigation possible au clavier, avec un contour de focus visible : brun feuilletage sur fond clair, doré sur fond sombre.
- À 375 px de large : pas de défilement horizontal, les titres longs passent à la ligne.
