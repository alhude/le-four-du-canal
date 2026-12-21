# User stories et liste des écrans — Le Four du Canal

## Les utilisateurs

- **Participant** : un pâtissier amateur, majeur ou mineur, qui découvre le concours, le plus souvent sur son téléphone.
- **Organisatrice** : la pâtissière. Elle gère les inscrits, saisit les notes du jury et envoie les e-mails.
- **Visiteur** : une personne curieuse qui veut seulement connaître le concours et les résultats.

## User stories

Format : *En tant que…, je veux…, afin de…* Chaque story a des critères d'acceptation, qui servent aussi de tests manuels.

### Palier 1 — Landing page et inscription

**US1 — Découvrir le concours**
En tant que visiteur, je veux comprendre en quelques secondes de quoi il s'agit, quand et où ça se passe, afin de savoir si je participe.
- [ ] La date, le lieu et le bouton « Je m'inscris » sont visibles sans faire défiler la page, sur mobile comme sur ordinateur.
- [ ] Le déroulé de la journée (10 h, 14 h, 17 h) est affiché.

**US2 — Connaître les règles**
En tant que participant, je veux connaître les critères, le jury et les prix, afin de préparer ma galette.
- [ ] Les 4 critères notés sur 10 et les 3 jurés sont présentés.
- [ ] Les prix des 3 premières places sont affichés.
- [ ] Une FAQ répond aux questions courantes (mineurs, garniture, transport de la galette, etc.).

**US3 — M'inscrire**
En tant que participant, je veux m'inscrire avec un formulaire simple, afin de réserver ma place.
- [ ] Champs obligatoires : prénom, nom, e-mail, téléphone, nom de la galette, garniture (frangipane, pomme ou autre).
- [ ] Une case obligatoire permet d'accepter le règlement et l'utilisation des données.
- [ ] Après l'envoi, un message clair confirme l'inscription en reprenant le prénom et le nom de la galette.

**US4 — Être guidé en cas d'erreur**
En tant que participant, je veux voir précisément ce qui ne va pas, afin de corriger sans tout ressaisir.
- [ ] Chaque champ invalide affiche un message sous lui, par exemple « Veuillez saisir un e-mail valide ».
- [ ] Les champs déjà remplis sont conservés.
- [ ] Un e-mail déjà inscrit affiche : « Cette adresse est déjà inscrite. »

**US5 — Inscrire un mineur**
En tant que parent ou participant mineur, je veux indiquer l'autorisation parentale, afin que l'inscription soit valable.
- [ ] Cocher « J'ai moins de 18 ans » fait apparaître le nom et l'e-mail d'un parent, ainsi que la case d'autorisation, qui deviennent obligatoires.

**US6 — Savoir si c'est complet**
En tant que participant, je veux savoir s'il reste des places, afin de ne pas remplir le formulaire pour rien.
- [ ] Le nombre de places restantes est affiché.
- [ ] À 30 inscrits ou après le 3 janvier à minuit, le formulaire est remplacé par un message « Inscriptions closes ».

### Palier 2 — Outil organisatrice

**US7 — Accéder à l'outil en sécurité**
En tant qu'organisatrice, je veux me connecter avec un identifiant et un mot de passe, afin que personne d'autre ne voie les données.
- [ ] Les pages de l'outil redirigent vers la page de connexion si l'on n'est pas connecté.
- [ ] Un bouton permet de se déconnecter.

**US8 — Consulter et gérer les participants**
En tant qu'organisatrice, je veux voir la liste des inscrits, afin de préparer la journée.
- [ ] Un tableau affiche le nom, le nom de la galette, la garniture, l'e-mail, le téléphone, un badge « Mineur » et la date d'inscription.
- [ ] Je peux supprimer un participant (après confirmation) et marquer sa galette comme « déposée ».
- [ ] Le compteur « X / 30 » est visible.

**US9 — Saisir les notes du jury**
En tant qu'organisatrice, je veux saisir les notes des 3 jurés pour chaque galette, afin de calculer le classement.
- [ ] Pour chaque participant : une grille de 3 jurés sur 4 critères, notés de 0 à 10.
- [ ] Une note en dehors de 0 à 10 est refusée avec un message.
- [ ] Je vois quelles galettes sont complètement notées.
- [ ] Seule une galette déposée peut être notée, et un dépôt ne peut plus être annulé tant que des notes sont saisies.

**US10 — Voir le classement**
En tant qu'organisatrice, je veux un classement calculé automatiquement, afin d'annoncer les résultats sans erreur.
- [ ] Total sur 40 = somme des moyennes des 3 jurés pour chaque critère.
- [ ] En cas d'égalité, le meilleur score en goût passe devant.
- [ ] Les galettes incomplètement notées sont signalées et ne sont pas classées.
- [ ] Les 3 premiers sont mis en avant avec leur prix.

### Palier 3 — E-mails

**US11 — Recevoir une confirmation**
En tant que participant, je veux recevoir un e-mail après mon inscription, afin d'avoir une trace et les infos pratiques.
- [ ] Déclencheur : inscription validée. Destinataire : le participant. Contenu : récapitulatif, déroulé, adresse et contact.

**US12 — Recevoir un rappel**
En tant que participant, je veux un rappel la veille, afin de ne pas oublier l'heure de dépôt.
- [ ] Déclencheur : clic sur « Envoyer le rappel » dans l'outil. Destinataires : tous les inscrits. Une confirmation est demandée avant l'envoi.

**US13 — Recevoir les résultats (bonus)**
En tant que participant, je veux connaître le classement, afin de savoir si j'ai gagné.
- [ ] Déclencheur : clic sur « Envoyer les résultats ». Destinataires : tous les inscrits.

**US14 — Être honnête sur l'envoi**
En tant qu'examinateur, je veux savoir si les e-mails partent vraiment, afin d'évaluer le prototype.
- [ ] L'outil affiche « Mode test : les e-mails sont envoyés uniquement à l'adresse de la développeuse ».
- [ ] Chaque envoi affiche son résultat (envoyé ou erreur) et n'annonce jamais un faux succès.

**US15 — Filtrer les participants selon leurs notes (bonus)**
En tant qu'organisatrice, je veux filtrer la liste des participants selon leurs notes, afin de voir d'un coup d'œil les galettes qui attendent encore le jury.
- [ ] Je peux afficher au choix : toutes les galettes, les complètement notées (12 notes sur 12), les partiellement notées (de 1 à 11 notes) ou les non notées (0 note, y compris les galettes pas encore déposées).
- [ ] Chaque choix indique son nombre de galettes, par exemple « Partiellement notées (2) ».
- [ ] Le filtre choisi est mis en évidence, et le titre de la liste rappelle ce qui est affiché.
- [ ] Si aucune galette ne correspond, un message le dit et propose d'afficher toutes les galettes.
- [ ] Le filtre fonctionne sur téléphone (cartes) comme sur ordinateur (tableau).

## Liste des écrans

| # | Écran | URL | Accès | Palier |
|---|-------|-----|-------|--------|
| E1 | Landing page (présentation, règles, prix, FAQ, infos pratiques) | `/` | Public | 1 |
| E2 | Formulaire d'inscription (section de E1, ancre `#inscription`) | `/#inscription` | Public | 1 |
| E3 | Confirmation d'inscription | `/merci` | Public | 1 |
| E4 | Inscriptions closes (état de E2) | — | Public | 1 |
| E5 | Connexion organisatrice | `/admin/connexion` | Public | 2 |
| E6 | Liste des participants | `/admin` | Organisatrice | 2 |
| E7 | Saisie des notes d'un participant | `/admin/notes/[id]` | Organisatrice | 2 |
| E8 | Classement | `/admin/classement` | Organisatrice | 2 |
| E9 | E-mails (envoyer le rappel et les résultats, historique) | `/admin/emails` | Organisatrice | 3 |
| M1 | Modèle d'e-mail de confirmation | — | — | 3 |
| M2 | Modèle d'e-mail de rappel | — | — | 3 |
| M3 | Modèle d'e-mail de résultats | — | — | 3 |

## Parcours principal (à montrer en démo)

1. Le visiteur arrive sur la landing page depuis le site WordPress.
2. Il clique sur « Je m'inscris » et remplit le formulaire. Une erreur s'affiche, il la corrige, puis il valide.
3. La page de confirmation s'affiche et l'e-mail de confirmation est reçu (en mode test).
4. L'organisatrice se connecte et voit le nouvel inscrit.
5. Elle saisit les notes et le classement se met à jour.
6. Elle envoie le rappel avec le bouton et voit le résultat de l'envoi.

## Données (tables Supabase)

- **participants** : id, prénom, nom, e-mail (unique), téléphone, nom_galette, garniture, est_mineur, parent_nom, parent_email, autorisation_parentale, accepte_reglement, galette_deposee, créé_le
- **notes** : id, participant_id, juré (pâtissière, client ou chef), goût, feuilletage, visuel, originalité (0 à 10) — une ligne par juré et par participant
- **envois_email** : id, type (confirmation, rappel ou résultats), destinataire, statut, envoyé_le
