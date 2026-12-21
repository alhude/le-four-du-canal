# Le Four du Canal — Concours de galettes des rois

Projet de formation (UNCODE SCHOOL) : landing page d'inscription au concours, outil pour l'organisatrice et e-mails.
Le cadrage complet est dans le dossier `docs/`.

**Site en ligne : [le-four-du-canal.vercel.app](https://le-four-du-canal.vercel.app)**

Le concours est fictif, mais les inscriptions sont réellement enregistrées : utilisez des informations inventées.

## Lancer le projet

Prérequis : Node.js, npm et un compte Supabase gratuit.

1. Créer un projet sur [Supabase](https://supabase.com), puis exécuter dans son éditeur SQL le contenu de `supabase/participants.sql`, puis celui de `supabase/limite-places.sql` puis celui de `supabase/notes.sql` et enfin celui de `supabase/envois-email.sql`.
2. Dans Supabase, créer le compte de l'organisatrice (**Authentication > Users > Add user**, avec **Auto Confirm User**), puis désactiver **Allow new users to sign up** dans les réglages de connexion.
3. Copier `.env.example` sous le nom `.env.local` et y remplir les six réglages : adresse du projet, clé secrète, clé publique, e-mail de l'organisatrice, clé [Resend](https://resend.com) et adresse du compte Resend. Ce fichier ne doit jamais aller sur GitHub.
4. Installer et lancer :

```bash
npm install
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

## Ce qui fonctionne réellement

- **Design system** (version 2, séance bonus 15) appliqué à toutes les pages et aux e-mails : titres en Anton majuscules, texte en Inter, grand bloc d'accueil brun nuit avec la photo fondue, sections sombres et claires en alternance, boutons en pilule. Voir `docs/04-design-system.md`, `app/globals.css` et la maquette `docs/design-v2.html`. Dans les e-mails, certaines messageries n'affichent pas Anton et la remplacent par Impact ou Arial.
- **Page de présentation du concours** (page d'accueil) : date et lieu, déroulé, critères, jury, prix, FAQ et infos pratiques. Les textes du concours se modifient surtout dans `lib/concours.ts`.
- **Inscription** : le formulaire enregistre les participants dans Supabase. Les erreurs s'affichent sous les champs, la saisie est conservée et un e-mail déjà inscrit est refusé.
- **Pages** `/merci` (confirmation), `/reglement` (texte simple, sans validation juridique) et une page « Page introuvable » pour les adresses inconnues.
- **Mineurs** : la case « J'ai moins de 18 ans » rend obligatoires le nom et l'e-mail d'un parent, ainsi que son autorisation.
- **Places et clôture** : le nombre de places restantes est lu dans Supabase à chaque visite. Le formulaire est remplacé par « Inscriptions closes » à 30 inscrits ou à la fin du dimanche 3 janvier 2027 (heure de Paris). La date se règle dans `lib/concours.ts`.
- **Outil de l'organisatrice** (`/admin`) : accès par e-mail et mot de passe, pour un seul compte. Il affiche la liste des participants et le compteur « X / 30 », et permet de marquer une galette comme déposée ou de supprimer une inscription après confirmation. Un filtre affiche au choix toutes les galettes, les complètement notées, les partiellement notées ou les non notées (séance bonus 16).
- **Notes du jury** (`/admin/notes/…`, depuis la liste) : 3 jurés × 4 critères, notes entières de 0 à 10. Seule une galette déposée peut être notée, et son dépôt ne peut plus être annulé tant que des notes sont saisies. La saisie peut se faire en plusieurs fois, et la liste indique le nombre de notes de chaque galette. Une fois les 12 notes enregistrées, on revient à la liste, qui propose la galette suivante.
- **Classement** (`/admin/classement`) : total sur 40 calculé automatiquement, égalités départagées par le goût, podium avec les prix et liste des galettes non classées. En cas d'égalité parfaite, les galettes sont ex æquo et les prix sont à décider avec le jury.
- **Mise en ligne** sur Vercel. Le site demande aux moteurs de recherche de ne pas l'afficher, et un bandeau en haut de chaque page indique que le concours est fictif.
- **E-mail de confirmation**, en **mode test** : il part après chaque inscription, mais arrive uniquement à l'adresse de la développeuse. La page de confirmation et l'outil (`/admin/emails`, avec l'historique des envois) l'indiquent. Si l'envoi échoue, l'inscription reste enregistrée.
- **Rappel et résultats**, en **mode test** : deux boutons de la page E-mails envoient un e-mail à chaque inscrit, après confirmation, et affichent le bilan (envoyés, erreurs). Les résultats donnent le podium (sans les prix), le rang de chaque participant et, pour les gagnants, leur prix ; ils ne partent que lorsque toutes les galettes déposées sont notées. L'envoi s'arrête après 3 erreurs de suite.
- L'adresse, l'e-mail et le téléphone de la boutique sont **fictifs**.

## Ce qui est simulé ou en mode test

- **Le concours lui-même** est fictif (projet d'école) : un bandeau le rappelle sur chaque page.
- **Les e-mails** partent vraiment, mais uniquement vers l'adresse de la développeuse (mode test de Resend). Chaque e-mail indique à qui il était destiné.
- **L'anonymat des galettes** pour le jury n'est pas géré par l'outil : il s'organise sur place, avec les fiches papier.

## Limites connues

- Le site en ligne et la version locale utilisent la **même base de données** : un essai sur l'un compte aussi sur l'autre.
- Les participants ne reçoivent aucun e-mail : il faudrait un nom de domaine vérifié dans Resend. Un envoi échoué n'est pas relancé automatiquement.
- Pas de récupération de mot de passe dans l'outil : il se change dans Supabase.
- Pas de liste d'attente ni de désinscription en ligne.
- Les données ne s'effacent pas toutes seules : l'organisatrice doit les supprimer un mois après l'événement.
- Le rappel n'est pas programmé : l'organisatrice l'envoie avec le bouton, la veille du concours.
- Abandonné : la version anglaise de la page (séance bonus 14).

## Mettre en ligne

1. Sur [Vercel](https://vercel.com), importer le dépôt GitHub.
2. Ajouter `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `SUPABASE_PUBLISHABLE_KEY`, `ORGANISATRICE_EMAIL`, `RESEND_API_KEY` et `EMAIL_TEST` dans **Environment Variables**, avec les valeurs de `.env.local`.
3. Cliquer sur **Deploy**. Ensuite, chaque envoi sur la branche `main` de GitHub met le site à jour.

Après un changement de réglage dans Vercel, il faut relancer un déploiement pour qu'il soit pris en compte.

## Crédits photos

Photos rangées dans `public/images/` :

- `galette.jpg` : Hellio42, sur [Pixabay](https://pixabay.com) (licence Pixabay), **image générée par IA**
- `boulangerie.jpg` : Minza Polat, sur [Unsplash](https://unsplash.com) (licence Unsplash)

## Stack

Next.js (App Router, TypeScript) · Tailwind CSS · Supabase · Resend (mode test) · Vercel.
