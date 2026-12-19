# Le Four du Canal — Concours de galettes des rois

Projet de formation (UNCODE SCHOOL) : landing page d'inscription au concours, outil pour l'organisatrice et e-mails.
Le cadrage complet est dans le dossier `docs/`.

## Lancer le projet

Prérequis : Node.js, npm et un compte Supabase gratuit.

1. Créer un projet sur [Supabase](https://supabase.com), puis exécuter dans son éditeur SQL le contenu de `supabase/participants.sql`, puis celui de `supabase/limite-places.sql`.
2. Copier `.env.example` sous le nom `.env.local` et y remplir l'adresse du projet et la clé secrète. Ce fichier ne doit jamais aller sur GitHub.
3. Installer et lancer :

```bash
npm install
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

## Ce qui fonctionne réellement

- **Design system** configuré (polices Fraunces et Inter, couleurs, boutons, champs, cartes) : voir la page de test [http://localhost:3000/design](http://localhost:3000/design). Cette page sera supprimée à la séance 12, avant la démo.
- **Page de présentation du concours** (page d'accueil) : date et lieu, déroulé, critères, jury, prix, FAQ et infos pratiques. Les textes du concours se modifient surtout dans `lib/concours.ts`.
- **Inscription** : le formulaire enregistre les participants dans Supabase. Les erreurs s'affichent sous les champs, la saisie est conservée et un e-mail déjà inscrit est refusé.
- **Pages** `/merci` (confirmation) et `/reglement` (texte simple, sans validation juridique).
- **Mineurs** : la case « J'ai moins de 18 ans » rend obligatoires le nom et l'e-mail d'un parent, ainsi que son autorisation.
- **Places et clôture** : le nombre de places restantes est lu dans Supabase à chaque visite. Le formulaire est remplacé par « Inscriptions closes » à 30 inscrits ou à la fin du dimanche 3 janvier 2027 (heure de Paris). La date se règle dans `lib/concours.ts`.
- **Pas encore fait** : mise en ligne (séance 6), outil de l'organisatrice (séances 7 à 9), e-mails (séances 10 et 11).
- L'adresse, l'e-mail et le téléphone de la boutique sont **fictifs**.

## Crédits photos

Photos rangées dans `public/images/` :

- `galette.jpg` : Ekaterina Bolovtsova, sur [Pexels](https://www.pexels.com) (licence Pexels)
- `boulangerie.jpg` : Minza Polat, sur [Unsplash](https://unsplash.com) (licence Unsplash)

## Stack

Next.js (App Router, TypeScript) · Tailwind CSS · Supabase · Resend (mode test) · Vercel.
