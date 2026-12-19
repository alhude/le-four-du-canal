# Le Four du Canal — Concours de galettes des rois

Projet de formation (UNCODE SCHOOL) : landing page d'inscription au concours, outil pour l'organisatrice et e-mails.
Le cadrage complet est dans le dossier `docs/`.

**Site en ligne : [le-four-du-canal.vercel.app](https://le-four-du-canal.vercel.app)**

Le concours est fictif, mais les inscriptions sont réellement enregistrées : utilisez des informations inventées.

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
- **Mise en ligne** sur Vercel. Le site demande aux moteurs de recherche de ne pas l'afficher, et un bandeau en haut de chaque page indique que le concours est fictif.
- **Pas encore fait** : outil de l'organisatrice (séances 7 à 9), e-mails (séances 10 et 11).
- L'adresse, l'e-mail et le téléphone de la boutique sont **fictifs**.

## Limites connues

- Le site en ligne et la version locale utilisent la **même base de données** : un essai sur l'un compte aussi sur l'autre.
- Aucun e-mail n'est envoyé pour le moment, et la page de confirmation l'indique.
- Pas de liste d'attente ni de désinscription en ligne.
- Les données ne s'effacent pas toutes seules : l'organisatrice doit les supprimer un mois après l'événement.

## Mettre en ligne

1. Sur [Vercel](https://vercel.com), importer le dépôt GitHub.
2. Ajouter `SUPABASE_URL` et `SUPABASE_SECRET_KEY` dans **Environment Variables**, avec les valeurs de `.env.local`.
3. Cliquer sur **Deploy**. Ensuite, chaque envoi sur la branche `main` de GitHub met le site à jour.

Après un changement de réglage dans Vercel, il faut relancer un déploiement pour qu'il soit pris en compte.

## Crédits photos

Photos rangées dans `public/images/` :

- `galette.jpg` : Hellio42, sur [Pixabay](https://pixabay.com) (licence Pixabay), **image générée par IA**
- `boulangerie.jpg` : Minza Polat, sur [Unsplash](https://unsplash.com) (licence Unsplash)

## Stack

Next.js (App Router, TypeScript) · Tailwind CSS · Supabase · Resend (mode test) · Vercel.
