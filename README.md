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
- La page d'accueil est encore celle par défaut de Next.js (la landing page arrive à la séance 3).
- Pas encore d'inscription, de base de données ni d'e-mails.

## Crédits photos

Photos issues d'[Unsplash](https://unsplash.com) (licence Unsplash), rangées dans `public/images/` :

- `galette.jpg` : Pasquale Farro
- `boulangerie.jpg` : Minza Polat

## Stack

Next.js (App Router, TypeScript) · Tailwind CSS · Supabase · Resend (mode test) · Vercel.
