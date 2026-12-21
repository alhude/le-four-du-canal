# Plan des tâches — 13 séances de 2 h

- Cadrage du 17/12 : 1 h 30
- **Total : 09 h 40**

Chaque séance suit le même rituel :
1. Ouvrir Claude Code dans le dossier du projet et demander : « Lis CLAUDE.md et docs/taches.md, on attaque la séance N ».
2. Passer en **mode plan** (touches Maj+Tab) et valider le plan proposé.
3. Laisser coder, puis **tester soi-même** dans le navigateur.
4. Noter les tests dans `docs/05-cahier-de-recette.md`.
5. Faire un **commit** et l'envoyer sur GitHub (« fais un commit et pousse sur GitHub »).
6. Noter le temps réel de la séance.
7. Cocher la séance ci-dessous.

## Préparation

- [x] **Séance 1 — Installation (2 h)**
  - Temps prévu : 2 h · Temps réel : 40 min
  - Activer Linux sur le Chromebook (déjà fait) et installer Node.js et Git.
  - Créer les comptes gratuits Vercel, Supabase et Resend (avec GitHub).
  - Créer le projet Next.js, le premier dépôt GitHub, et copier `CLAUDE.md` et le dossier `docs/`.
  - ✅ Terminé quand : la page par défaut de Next.js s'affiche sur `localhost:3000` et le code est sur GitHub.

- [x] **Séance 2 — Cadrage et design (2 h)**
  - Temps prévu : 2 h · Temps réel : 1 h
  - Relire la note de cadrage, les user stories, le design system et les maquettes (https://claude.ai/artifact/RmNHSDJMuRMoWSdoo4PsXr), et ajuster si besoin.
  - Choisir 2 ou 3 photos sur Unsplash.
  - Faire configurer par Claude Code les couleurs et les polices du design system.
  - ✅ Terminé quand : une page test affiche les bonnes polices, couleurs et boutons.

## Palier 1 — Landing page

- [x] **Séance 3 — Page de présentation (US1, US2)**
  - Temps prévu : 2 h · Temps réel : 35 min
  - ✅ Toutes les sections sont présentes et lisibles sur mobile (testé avec l'outil mobile de Chrome).

- [x] **Séance 4 — Formulaire et enregistrement (US3, US4)**
  - Temps prévu : 2 h · Temps réel : 35 min
  - Créer la table `participants` dans Supabase.
  - ✅ Une inscription apparaît dans Supabase, et les erreurs s'affichent sous les champs.

- [x] **Séance 5 — Mineurs, doublons, places et clôture (US5, US6)**
  - Temps prévu : 2 h · Temps réel : 25 min
  - ✅ Les 4 cas sont testés et notés dans le cahier de recette.

- [x] **Séance 6 — Mise en ligne et README**
  - Temps prévu : 2 h · Temps réel : 35 min
  - Déployer sur Vercel et rédiger la première version du README.
  - ✅ L'URL publique fonctionne sur téléphone. **Le palier 1 est livrable.**

## Palier 2 — Outil organisatrice

- [x] **Séance 7 — Connexion et liste des participants (US7, US8)**
  - Temps prévu : 2 h · Temps réel : 40 min (dont 15 min de réglage Vercel)
  - ✅ L'outil est réservé à l'organisatrice, et les tests R19 à R25 sont conformes.
- [x] **Séance 8 — Saisie des notes (US9)**
  - Temps prévu : 2 h · Temps réel : 15 min
  - ✅ Les notes sont enregistrées, seulement pour les galettes déposées, et les tests R26 à R27f sont conformes.
- [x] **Séance 9 — Classement (US10)**
  - Temps prévu : 2 h · Temps réel : 30 min
  - Tester avec un jeu de notes qui contient une égalité.
  - ✅ Les tests R28 à R30h sont conformes. **Le palier 2 est livrable.**

## Palier 3 — E-mails

- [x] **Séance 10 — E-mail de confirmation (US11, US14)**
  - Temps prévu : 2 h · Temps réel : 50 min
  - ✅ L'e-mail part en mode test après chaque inscription, et les tests R31 à R33 et R37 à R37d sont conformes.
- [x] **Séance 11 — Rappel et résultats avec les boutons (US12, US13)**
  - Temps prévu : 2 h · Temps réel : 15 min
  - ✅ Les tests R34 à R36e sont conformes. **Le palier 3 est livrable.**

## Bonus (si le temps le permet)

Ces séances peuvent passer avant les séances 12 et 13 s'il reste du temps.

- [ ] ~~**Séance 14 — Landing page en anglais**~~ : **abandonnée** (décision du 21/12/2026)
  - Ce qui était prévu : copie anglaise des textes, page `/en` et lien FR | EN.
- [x] **Séance 15 — Revoir le design**
  - Temps prévu : 2 h · Temps réel : 1 h
  - Inspirée de la maquette `docs/design-v2.html` : titres en Anton, brun nuit, bloc d'accueil sombre avec la photo fondue, sections alternées, boutons en pilule (pages publiques, outil organisatrice, e-mails).
  - ✅ Les tests R44 à R51 sont conformes.
- [x] **Séance 16 — Filtre des participants selon leurs notes (US15)**
  - Temps prévu : 2 h · Temps réel : 25 min
  - Dans la liste des participants, afficher au choix les galettes complètement notées, partiellement notées ou non notées : boutons en pilule sur ordinateur, liste déroulante sur téléphone.
  - ✅ Les tests R52 à R57 sont conformes.

## Finalisation

- [x] **Séance 12 — Vérifications finales**
  - Temps prévu : 2 h · Temps réel : 25 min
  - ✅ Documents à jour, page de test supprimée, parcours de la démo (R43) conforme sur téléphone.
  - Mettre à jour la note de cadrage et le README (ce qui fonctionne et ce qui est simulé), et refaire tout le parcours.
  - Supprimer la page de test du design (`app/design/`), avant la démo, et retirer sa mention du README.
- [ ] **Séance 13 — Démo et marge**
  - Temps prévu : 2 h · Temps réel : …
  - Enregistrer la démo vidéo du parcours principal (environ 3 minutes). Cette séance sert aussi de réserve en cas de retard.

## Si le temps manque

Arrêtez-vous à la fin d'un palier (séance 6 ou 9) plutôt qu'au milieu. Mettez à jour la note de cadrage en indiquant le niveau livré.
