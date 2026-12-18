# Design system — Le Four du Canal

Ambiance : **artisanale et chaleureuse, avec une touche festive pour l'Épiphanie**. Ton : vouvoiement chaleureux.

## Couleurs

| Rôle | Nom | Hex | Usage |
|------|-----|-----|-------|
| Fond | Crème | `#FBF6EC` | Fond des pages |
| Surface | Blanc farine | `#FFFFFF` | Cartes et formulaires |
| Surface alternative | Pâte | `#F3E6CF` | Sections alternées, FAQ |
| Accent | Doré fève | `#C9962B` | Décorations, icônes, étoiles (pas pour le texte sur crème) |
| Bouton principal | Brun feuilletage | `#8A5A1F` | Boutons et liens (contraste AA sur crème) |
| Bouton survolé | Brun cuit | `#6E4515` | Survol et appui |
| Texte | Brun foncé | `#3B2A1A` | Titres et texte courant |
| Texte secondaire | Brun doux | `#6B5744` | Aides, légendes, bordure des champs de formulaire |
| Bordure | Sable | `#E2D3B8` | Séparateurs et contours décoratifs (trop pâle pour les champs) |
| Succès | Vert sauge | `#3F7A4A` | Confirmation |
| Erreur | Rouge cerise | `#B3261E` | Messages d'erreur |

Règle : le texte est toujours en brun foncé ou blanc. Le doré reste décoratif.

## Typographie

- **Titres** : Fraunces (Google Fonts), graisse 600
- **Texte** : Inter (Google Fonts), graisses 400 et 600

| Style | Taille mobile | Taille ordinateur |
|-------|---------------|-------------------|
| H1 | 36 px | 56 px |
| H2 | 28 px | 36 px |
| H3 | 20 px | 24 px |
| Texte | 16 px | 18 px |
| Petit | 14 px | 14 px |

## Espacements et formes

- Échelle d'espacement : 4, 8, 12, 16, 24, 32, 48, 64 px
- Arrondis : 8 px (champs), 12 px (boutons), 16 px (cartes)
- Ombre des cartes : `0 2px 12px rgba(59, 42, 26, 0.08)`
- Largeur maximale du contenu : 1120 px. Marges latérales sur mobile : 20 px.

## Composants

- **Bouton principal** : fond brun feuilletage, texte blanc, hauteur 48 px, arrondi 12 px. Il devient brun cuit au survol.
- **Bouton secondaire** : contour brun feuilletage, fond transparent.
- **Bouton danger** (supprimer) : contour rouge cerise. Il demande toujours une confirmation.
- **Champ de formulaire** : libellé au-dessus (jamais seulement un texte indicatif dans le champ), hauteur 48 px, bordure brun doux (contraste suffisant sur fond blanc, le sable étant trop pâle). Bordure brun feuilletage quand le champ est actif, rouge en cas d'erreur, avec le message d'erreur dessous.
- **Case à cocher** : 20 px, avec un libellé cliquable.
- **Carte** : fond blanc, arrondi 16 px, ombre légère, marge intérieure de 24 px.
- **Badge** : petite pastille arrondie (« Mineur », « Déposée », « Notée »).
- **Bandeau d'info** : fond pâte avec une icône, par exemple pour « Mode test : e-mails envoyés uniquement à la développeuse ».
- **Compteur de places** : « 12 places restantes sur 30 », avec une barre de progression dorée.

## Accessibilité

- Contraste minimum AA (4,5:1) pour le texte.
- Zones cliquables d'au moins 44 × 44 px.
- Tous les champs ont un libellé, et les erreurs sont liées à leur champ.
- Navigation possible au clavier, avec un contour de focus visible.
