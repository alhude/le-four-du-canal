# Le Four du Canal — Concours de galettes des rois

Projet de formation (UNCODE SCHOOL) : landing page d'inscription au concours, outil pour l'organisatrice et e-mails.
Le cadrage complet est dans le dossier `docs/`.

## Lancer le projet

Prérequis : Node.js et npm.

```bash
npm install
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

## Ce qui fonctionne réellement

- **Design system** configuré (polices Fraunces et Inter, couleurs, boutons, champs, cartes) : voir la page de test [http://localhost:3000/design](http://localhost:3000/design). Cette page sera supprimée à la séance 12, avant la démo.
- **Page de présentation du concours** (page d'accueil) : date et lieu, déroulé, critères, jury, prix, FAQ et infos pratiques. Les textes du concours se modifient surtout dans `lib/concours.ts`.
- **Pas encore d'inscription en ligne** : le bouton « Je m'inscris » mène à un encart qui l'indique. Le formulaire arrive à la séance 4.
- Pas encore de compteur de places, de base de données ni d'e-mails.
- L'adresse, l'e-mail et le téléphone de la boutique sont **fictifs**.

## Crédits photos

Photos rangées dans `public/images/` :

- `galette.jpg` : Ekaterina Bolovtsova, sur [Pexels](https://www.pexels.com) (licence Pexels)
- `boulangerie.jpg` : Minza Polat, sur [Unsplash](https://unsplash.com) (licence Unsplash)

## Stack

Next.js (App Router, TypeScript) · Tailwind CSS · Supabase · Resend (mode test) · Vercel.
