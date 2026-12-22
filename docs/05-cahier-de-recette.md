# Cahier de recette — Le Four du Canal

Ce document liste les **tests manuels** à réaliser pour vérifier que le prototype fait bien ce qui est prévu dans les user stories (`02-user-stories-et-ecrans.md`).

## Comment l'utiliser

1. À la fin de chaque séance, jouez les tests du palier en cours.
2. Remplissez les colonnes **Obtenu**, **Statut** et **Date**.
3. Statut : ✅ OK · ❌ KO (à corriger) · ⏸️ Non testé · ➖ Hors périmètre
4. Un test KO devient la première tâche de la séance suivante. Une fois corrigé, rejouez-le et notez la nouvelle date.
5. Pour le rendu, choisissez 2 ou 3 tests représentatifs (✅) et ajoutez si possible une capture d'écran dans `docs/captures/`.

**Environnements** : `local` (votre Chromebook, `localhost:3000`) et `en ligne` (URL Vercel).
**Appareils** : ordinateur (Chrome) + mobile (vrai téléphone, ou outil mobile de Chrome à 375 px).

**Jeu de données de test** (à créer pour les tests) :
- Participant majeur : Camille Dupont · camille.test@exemple.fr · 06 12 34 56 78 · « La Royale aux agrumes » · Autre
- Participant mineur : Lucas Petit · lucas.test@exemple.fr · parent Marie Petit · marie.test@exemple.fr
- Pour les e-mails : utiliser **votre propre adresse** (mode test de Resend).

---

## Séance 2 — Design system (page test `/design`)

> La page `/design` a été supprimée à la séance 12, avant la démo. Le design system reste appliqué à toutes les pages.

| ID | Test | Étapes | Résultat attendu | Obtenu | Statut | Date |
|----|------|--------|------------------|--------|--------|------|
| D01 | Polices | Ouvrir `localhost:3000/design` | Les titres sont en Fraunces (police à empattements), le texte en Inter | Titres en Fraunces, texte en Inter | ✅ | 18/12/2026 |
| D02 | Couleurs | Comparer les pastilles avec `docs/04-design-system.md` | Les 11 couleurs sont présentes, fond de page crème | Les 11 couleurs sont conformes, fond crème | ✅ | 18/12/2026 |
| D03 | Boutons | Survoler les 3 boutons, puis les parcourir avec la touche Tab | Le bouton principal devient brun cuit au survol, le contour de focus est visible | Survol brun cuit et contour de focus visibles | ✅ | 18/12/2026 |
| D04 | Champ en erreur | Regarder le champ « E-mail » | Bordure rouge et message d'erreur sous le champ | Bordure rouge et message sous le champ | ✅ | 18/12/2026 |
| D05 | Affichage mobile | Outil mobile de Chrome à 375 px | Pas de défilement horizontal, textes lisibles, couleurs en 2 colonnes | Pas de défilement horizontal, textes lisibles. Pas d'effet de survol en mode mobile : normal sur écran tactile (l'effet n'apparaît qu'au moment de l'appui) | ✅ | 18/12/2026 |

## Palier 1 — Landing page et inscription

| ID | US | Test | Étapes | Résultat attendu | Obtenu | Statut | Date |
|----|----|------|--------|------------------|--------|--------|------|
| R01 | US1 | Infos clés visibles | Ouvrir la page sur mobile | La date, le lieu et le bouton « Je m'inscris » sont visibles sans faire défiler | Conforme. Rejoué à la séance 5 avec le compteur de places, puis à la séance 6 avec le bandeau « Projet d'école » | ✅ | 19/12/2026 |
| R02 | US1 | Bouton d'inscription | Cliquer sur « Je m'inscris » | La page descend jusqu'au formulaire | Rejoué à la séance 4 : la page descend jusqu'au vrai formulaire | ✅ | 19/12/2026 |
| R03 | US2 | Contenu complet | Parcourir la page | Le déroulé, les 4 critères, les 3 jurés, les 3 prix et la FAQ sont présents | Conforme | ✅ | 19/12/2026 |
| R04 | US1 | Affichage mobile | Afficher la page à 375 px de large | Pas de défilement horizontal, textes lisibles, boutons faciles à toucher | Conforme | ✅ | 19/12/2026 |
| R04b | US1 | Menu fixe (ordinateur) | Faire défiler la page, cliquer sur un lien du menu, puis sur le nom de la boutique | Le menu reste visible en haut, le titre de la section n'est pas caché, le nom ramène en haut de la page | Conforme | ✅ | 19/12/2026 |
| R05 | US3 | **Inscription valide** (parcours principal) | Remplir tous les champs avec Camille, cocher le règlement, valider | La page de confirmation affiche « Merci Camille » et le nom de la galette | Conforme | ✅ | 19/12/2026 |
| R06 | US3 | Enregistrement | Après R05, ouvrir la table `participants` dans Supabase | La ligne de Camille est présente avec toutes les infos | Conforme | ✅ | 19/12/2026 |
| R07 | US4 | Champs vides | Valider le formulaire vide | Un message sous chaque champ obligatoire, rien n'est enregistré | Conforme | ✅ | 19/12/2026 |
| R08 | US4 | E-mail invalide | Saisir `camille@` puis valider | « Veuillez saisir un e-mail valide » sous le champ, les autres champs restent remplis | Conforme | ✅ | 19/12/2026 |
| R09 | US4 | Téléphone invalide | Saisir `123` puis valider | Message d'erreur sous le champ téléphone | Conforme | ✅ | 19/12/2026 |
| R10 | US3 | Règlement non accepté | Tout remplir sans cocher le règlement | Message d'erreur, inscription refusée | Conforme | ✅ | 19/12/2026 |
| R11 | US4 | Doublon | Réinscrire l'adresse de Camille | « Cette adresse est déjà inscrite. », pas de 2e ligne dans Supabase | Conforme | ✅ | 19/12/2026 |
| R11b | US3 | Lecture du règlement | Cliquer sur « Lire le règlement », puis afficher `/reglement` à 375 px de large | Le règlement s'ouvre dans un nouvel onglet, la saisie est conservée, le texte est lisible sur mobile | Conforme | ✅ | 19/12/2026 |
| R12 | US5 | Mineur : champs parent | Cocher « J'ai moins de 18 ans » | Les champs parent et la case d'autorisation apparaissent | Conforme | ✅ | 19/12/2026 |
| R13 | US5 | Mineur sans autorisation | Cocher « moins de 18 ans », remplir le parent sans cocher l'autorisation, valider | Message « autorisation obligatoire », inscription refusée | Conforme | ✅ | 19/12/2026 |
| R14 | US5 | Mineur valide | Inscrire Lucas avec autorisation | Confirmation affichée, badge mineur et infos du parent enregistrés | Confirmation affichée, statut mineur et infos du parent enregistrés. Le badge s'affichera dans l'outil (R23, séance 7) | ✅ | 19/12/2026 |
| R15 | US6 | Compteur de places | Comparer le compteur avant et après une inscription | Le nombre de places restantes baisse de 1 | Conforme | ✅ | 19/12/2026 |
| R16 | US6 | Concours complet | Ajouter des inscrits de test jusqu'à 30, puis recharger la page | Le formulaire est remplacé par « Inscriptions closes » | Conforme | ✅ | 19/12/2026 |
| R16b | US6 | Dernière place (test technique, fait par Claude Code) | Envoyer 5 inscriptions en même temps à la base quand il reste 1 place | Une seule est acceptée, le total reste à 30 | 1 acceptée, 4 refusées, total 30 | ✅ | 19/12/2026 |
| R17 | US6 | Date dépassée | Mettre temporairement la date limite dans le passé (variable de config) | « Inscriptions closes » s'affiche | Conforme | ✅ | 19/12/2026 |
| R18 | — | Version en ligne | Refaire R05 sur l'URL Vercel, depuis un téléphone | Même résultat qu'en local | Conforme, testé sur téléphone | ✅ | 19/12/2026 |

## Palier 2 — Outil organisatrice

| ID | US | Test | Étapes | Résultat attendu | Obtenu | Statut | Date |
|----|----|------|--------|------------------|--------|--------|------|
| R19 | US7 | Accès protégé | Sans être connectée, ouvrir `/admin` | Redirection vers la page de connexion | Conforme | ✅ | 19/12/2026 |
| R20 | US7 | Mauvais mot de passe | Se connecter avec un mot de passe faux | Message d'erreur clair, pas d'accès | Conforme | ✅ | 19/12/2026 |
| R21 | US7 | Connexion et déconnexion | Se connecter, puis cliquer sur « Se déconnecter » | Accès à la liste, puis retour à la page de connexion | Conforme | ✅ | 19/12/2026 |
| R22 | US8 | Liste des participants | Ouvrir la liste | Tous les inscrits s'affichent avec le compteur « X / 30 » | Conforme | ✅ | 19/12/2026 |
| R23 | US8 | Badge mineur | Repérer Lucas dans la liste | Le badge « Mineur » est affiché | Conforme | ✅ | 19/12/2026 |
| R24 | US8 | Galette déposée | Marquer une galette comme déposée | Le statut passe à « Déposée » et reste après rechargement | Conforme | ✅ | 19/12/2026 |
| R25 | US8 | Suppression | Supprimer un participant de test | Une confirmation est demandée, puis la ligne disparaît et une place se libère | Conforme | ✅ | 19/12/2026 |
| R26 | US9 | Saisie des notes | Saisir les notes des 3 jurés pour une galette, enregistrer | Les notes sont enregistrées et la galette apparaît comme « Notée » | Conforme | ✅ | 20/12/2026 |
| R27 | US9 | Note hors limites | Saisir `12` ou `-1` | Message « Note entre 0 et 10 », rien n'est enregistré | Conforme | ✅ | 20/12/2026 |
| R27b | US9 | Saisie partielle | Saisir les 4 notes d'un seul juré, enregistrer, puis recharger la page | Les 4 notes sont conservées, la liste affiche « 4 / 12 notes » | Conforme | ✅ | 20/12/2026 |
| R27c | US9 | Affichage mobile | Afficher la page de notes à 375 px de large | Les 3 jurés sont l'un sous l'autre, pas de défilement horizontal | Conforme | ✅ | 20/12/2026 |
| R27d | US7 | Notes protégées | Se déconnecter, puis ouvrir l'adresse d'une page de notes | Redirection vers la page de connexion | Conforme | ✅ | 20/12/2026 |
| R27e | US9 | Notes après le dépôt | Regarder une galette non déposée dans la liste, puis la marquer comme déposée | Avant : pas de bouton « Saisir les notes ». Après : le bouton apparaît | Conforme | ✅ | 20/12/2026 |
| R27f | US9 | Dépôt verrouillé | Saisir une note, puis revenir à la liste. Vider ensuite toutes les notes et enregistrer | Avec une note : « Annuler le dépôt » est remplacé par une explication. Sans note : le bouton revient | Conforme | ✅ | 20/12/2026 |
| R28 | US10 | **Calcul du total** | Saisir le jeu de notes A (ci-dessous) | Total affiché = **33,7** | Conforme | ✅ | 20/12/2026 |
| R29 | US10 | **Égalité départagée** | Saisir les jeux B et C (ci-dessous) | B et C ont tous deux 31,3 : **B passe devant** (goût 8,7 contre 8,0) | Conforme | ✅ | 20/12/2026 |
| R30 | US10 | Notes incomplètes | Laisser un juré sans notes pour une galette | La galette apparaît « Non classée » | Conforme | ✅ | 20/12/2026 |
| R30b | US10 | Podium et prix | Regarder le podium avec les jeux A, B et C | A, B et C sont 1er, 2e et 3e, chacun avec son prix | Conforme | ✅ | 20/12/2026 |
| R30c | US10 | Affichage mobile | Afficher le classement à 375 px de large | Une carte par galette, pas de défilement horizontal, menu lisible | Conforme | ✅ | 20/12/2026 |
| R30d | US7 | Classement protégé | Se déconnecter, puis ouvrir `/admin/classement` | Redirection vers la page de connexion | Conforme | ✅ | 20/12/2026 |
| R30e | US10 | Égalité parfaite (test technique, fait par Claude Code) | Calculer le classement avec deux galettes aux notes identiques | Même rang pour les deux, la suivante saute un rang (1, 1, 3) | 1, 1, 3 avec les notes du jeu A en double et celles du jeu B | ✅ | 20/12/2026 |
| R30f | US9 | Nombre de notes visible | Regarder une galette complètement notée dans la liste, puis ouvrir ses notes | La liste affiche « Notée : 12 / 12 notes », la page de notes « 12 / 12 notes enregistrées » | Conforme | ✅ | 20/12/2026 |
| R30g | US9 | Retour automatique | Compléter les 12 notes d'une galette et enregistrer. Rouvrir ensuite cette galette | Retour à la liste avec un message de confirmation et, s'il en reste une, un bouton vers la galette suivante. À la réouverture, les notes sont les bonnes | Conforme | ✅ | 20/12/2026 |
| R30h | US7 | Déconnexion sur mobile | Afficher les 3 pages de l'outil à 375 px, aller tout en bas et cliquer sur « Se déconnecter » | Le bouton est en bas de page et plus en haut, il ramène à la page de connexion. Sur ordinateur, il reste en haut | Conforme | ✅ | 20/12/2026 |

**Jeux de notes pour R28 et R29** (goût / feuilletage / visuel / originalité) :

| Jeu | Pâtissière | Client | Chef | Moyennes | Total |
|-----|------------|------|--------|----------|-------|
| A | 9 / 9 / 8 / 8 | 9 / 9 / 8 / 8 | 9 / 8 / 9 / 7 | 9,0 / 8,7 / 8,3 / 7,7 | **33,7** |
| B | 9 / 8 / 7 / 8 | 8 / 7 / 7 / 8 | 9 / 8 / 8 / 7 | 8,7 / 7,7 / 7,3 / 7,7 | **31,3** (31,33) |
| C | 8 / 8 / 8 / 7 | 8 / 8 / 7 / 7 | 8 / 9 / 8 / 8 | 8,0 / 8,3 / 7,7 / 7,3 | **31,3** (31,33) |

> Les totaux exacts de B et C sont tous deux 94/3 ≈ 31,33 : l'égalité est réelle, et c'est le goût qui doit les départager.

## Palier 3 — E-mails

| ID | US | Test | Étapes | Résultat attendu | Obtenu | Statut | Date |
|----|----|------|--------|------------------|--------|--------|------|
| R31 | US11 | Confirmation reçue | S'inscrire avec votre propre adresse | E-mail reçu en moins d'une minute, avec le prénom, la galette, la date et l'heure de dépôt | Conforme | ✅ | 20/12/2026 |
| R31b | US11 | Confirmation en ligne | S'inscrire sur l'URL Vercel avec une adresse inventée | E-mail reçu chez la développeuse, envoi visible dans l'historique | Conforme | ✅ | 20/12/2026 |
| R32 | US11 | Affichage de l'e-mail | Ouvrir l'e-mail sur téléphone | Mise en page lisible, pas de texte `{{…}}` ou vide | Conforme | ✅ | 20/12/2026 |
| R33 | US11 | Échec d'envoi | Mettre une clé Resend fausse dans `.env.local`, s'inscrire | L'inscription est enregistrée, l'erreur d'envoi est notée et la page n'annonce pas un e-mail envoyé | Conforme | ✅ | 20/12/2026 |
| R34 | US12 | Rappel avec confirmation | Cliquer sur « Envoyer le rappel » | Une fenêtre demande confirmation avant l'envoi | Conforme | ✅ | 21/12/2026 |
| R35 | US12 | Rappel reçu | Confirmer l'envoi | Résultat affiché (X envoyés / Y erreurs), e-mail reçu sur votre adresse | Conforme | ✅ | 21/12/2026 |
| R36 | US13 | Résultats | Cliquer sur « Envoyer les résultats » | E-mail reçu avec le classement du podium | Conforme. À la demande de l'organisatrice, le podium de l'e-mail ne donne plus les prix, seulement le classement : seuls les gagnants voient leur prix | ✅ | 21/12/2026 |
| R36b | US13 | Résultats bloqués | Laisser une galette déposée incomplètement notée, puis ouvrir la page E-mails | Le bouton « Envoyer les résultats » est grisé, avec une explication | Conforme | ✅ | 21/12/2026 |
| R36c | US12 | Annulation | Cliquer sur « Envoyer le rappel », puis sur « Annuler » | La fenêtre se ferme, aucun e-mail ne part, l'historique ne change pas | Conforme | ✅ | 21/12/2026 |
| R36d | US14 | Échec de l'envoi groupé | Mettre la clé `re_fausse` dans `.env.local`, puis envoyer le rappel | Bilan en rouge (« 0 envoyé, 3 erreurs… »), l'envoi s'arrête après 3 erreurs, et rien n'est annoncé comme envoyé | Conforme | ✅ | 21/12/2026 |
| R36e | US12 | Affichage mobile | Afficher la page E-mails et la fenêtre de confirmation à 375 px | Les deux cartes sont l'une sous l'autre, la fenêtre est lisible, pas de défilement horizontal | Conforme | ✅ | 21/12/2026 |
| R37 | US14 | Honnêteté du mode test | Ouvrir la page E-mails de l'outil | Le bandeau « Mode test : e-mails envoyés uniquement à l'adresse de la développeuse » est visible | Conforme | ✅ | 20/12/2026 |
| R37b | US14 | Historique des envois | Après R31 et R33, ouvrir la page E-mails de l'outil | Un envoi « Envoyé (mode test) » et un envoi « Erreur » sont affichés, avec la date et l'adresse du participant | Conforme | ✅ | 20/12/2026 |
| R37c | US14 | Affichage mobile | Afficher la page E-mails à 375 px de large | Pas de défilement horizontal, les 3 liens du menu sont lisibles | Conforme | ✅ | 20/12/2026 |
| R37d | US7 | Historique protégé | Se déconnecter, puis ouvrir `/admin/emails` | Redirection vers la page de connexion | Conforme | ✅ | 20/12/2026 |
| R37e | US14 | Nom dans l'historique | Ouvrir la page E-mails de l'outil | Chaque envoi affiche le prénom et le nom du participant, puis son adresse | Conforme | ✅ | 20/12/2026 |

## Tests transverses

| ID | Test | Étapes | Résultat attendu | Obtenu | Statut | Date |
|----|------|--------|------------------|--------|--------|------|
| R38 | Aucun bouton factice | Cliquer sur chaque bouton et lien de toutes les pages | Chacun fait ce qu'il annonce, ou indique clairement qu'il est simulé | Conforme | ✅ | 21/12/2026 |
| R39 | Navigation au clavier | Remplir le formulaire avec la seule touche Tab | Tous les champs sont accessibles et le focus est visible | Conforme | ✅ | 21/12/2026 |
| R40 | Secrets protégés | Vérifier sur GitHub que `.env.local` n'y est pas | Le fichier est absent, seul `.env.example` est présent | `.env.local` absent, `.env.example` présent, aucune clé Supabase ni Resend dans l'historique (vérifié par Claude Code, refait à la séance 12) | ✅ | 21/12/2026 |
| R41 | README | Suivre le README sur un dossier vierge | Le projet démarre sans aide supplémentaire | Copie neuve installée et lancée avec succès, avec la base Supabase existante (vérifié par Claude Code, refait à la séance 12 avec 6 réglages et 4 fichiers SQL) | ✅ | 21/12/2026 |
| R42 | Page introuvable | Ouvrir une adresse inconnue, par exemple `/design` | Une page « Page introuvable » en français, avec un bouton vers la page du concours | Conforme | ✅ | 21/12/2026 |
| R43 | **Parcours principal de la démo** (téléphone, en ligne) | Inscription avec une erreur corrigée, e-mail reçu, connexion, dépôt, notes, classement, envoi du rappel | Chaque étape fonctionne comme prévu | Conforme, sur téléphone et en ligne | ✅ | 21/12/2026 |
| R44 | Design v2 : accueil sur téléphone | Ouvrir l'accueil à 375 px de large | Photo au-dessus du titre, fondue vers le bas ; rien ne déborde, le titre passe à la ligne | Conforme | ✅ | 21/12/2026 |
| R45 | Design v2 : accueil sur ordinateur | Ouvrir l'accueil en plein écran, sans faire défiler | Photo à droite fondue vers la gauche ; bouton « Je m'inscris » visible en entier, sur une ligne | Conforme | ✅ | 21/12/2026 |
| R46 | Design v2 : titres et sur-titres | Parcourir la page d'accueil | Titres en Anton majuscules, texte en Inter ; chaque section a son sur-titre précédé d'un trait (doré sur fond sombre, brun sur fond clair) | Conforme | ✅ | 21/12/2026 |
| R47 | Design v2 : alternance des sections | Faire défiler la page jusqu'en bas | Sections sombres et claires en alternance, pied de page sombre ; écart raisonnable entre l'accueil et « Le jour J » | Conforme | ✅ | 21/12/2026 |
| R48 | Design v2 : clavier sur fond sombre | Parcourir la page avec la touche Tab | Contour de focus toujours visible : doré sur fond sombre, brun sur fond clair | Conforme | ✅ | 21/12/2026 |
| R49 | Design v2 : formulaire d'inscription | Valider avec un e-mail incorrect | Erreur sous le champ, saisie conservée, boutons en pilule | Conforme | ✅ | 21/12/2026 |
| R50 | Design v2 : outil organisatrice | Se connecter, ouvrir Participants, Classement et E-mails | En-tête sombre, page en cours soulignée en doré, tableaux lisibles, « Se déconnecter » lisible sur ordinateur et téléphone | Conforme | ✅ | 21/12/2026 |
| R51 | Design v2 : e-mail | Faire une inscription de test et ouvrir l'e-mail reçu | En-tête sombre avec le nom de la boutique, titres en majuscules, bandeau « Mode test » présent | Conforme | ✅ | 21/12/2026 |
| R52 | Filtre : les quatre choix | Cliquer sur chaque bouton du filtre (ordinateur) | Seules les bonnes galettes s'affichent ; le bouton choisi est en brun plein ; le titre rappelle le filtre et le nombre | Conforme | ✅ | 21/12/2026 |
| R53 | Filtre : les nombres | Comparer le nombre de chaque bouton aux badges « X / 12 notes » | « Toutes » est la somme des trois autres ; une galette non déposée compte dans « Non notées » | Conforme | ✅ | 21/12/2026 |
| R54 | Filtre sans résultat | Choisir un filtre qui ne contient aucune galette | Un message l'explique ; « Afficher toutes les galettes » ramène à la liste complète | Conforme | ✅ | 21/12/2026 |
| R55 | Filtre : une galette change de filtre | Saisir une note sur une galette non notée, puis compléter ses 12 notes | Elle passe dans « Partiellement notées », puis dans « Complètement notées » | Conforme | ✅ | 21/12/2026 |
| R56 | Filtre : adresse modifiée à la main | Ouvrir `/admin?notes=nimportequoi` | Toutes les galettes s'affichent, sans erreur | Conforme | ✅ | 21/12/2026 |
| R57 | Filtre sur téléphone | Afficher la liste à 375 px et choisir chaque option de la liste déroulante | Le filtre tient sur une ligne, la flèche n'est pas collée au bord, la liste se met à jour dès le choix et la bonne option reste affichée | Conforme | ✅ | 21/12/2026 |
| R58 | Astérisques : champs principaux | Ouvrir le formulaire d'inscription | Phrase « Les champs marqués d'un astérisque (*) sont obligatoires. » en haut ; un * après Prénom, Nom, E-mail, Téléphone, Nom de votre galette, Garniture et la case du règlement | Conforme | ✅ | 22/12/2026 |
| R59 | Astérisques : partie mineur | Cocher « J'ai moins de 18 ans » | Pas de * sur cette case ; un * après les deux champs du parent et la case d'autorisation | Conforme | ✅ | 22/12/2026 |
| R60 | Astérisques sur téléphone | Afficher le formulaire à 375 px de large | Les * restent sur la même ligne que leur libellé, rien ne déborde | Conforme | ✅ | 22/12/2026 |
| R61 | Astérisques : rien d'autre ne change | Valider le formulaire vide | Les messages d'erreur s'affichent toujours sous chaque champ, comme avant | Conforme | ✅ | 22/12/2026 |
| R62 | Pas d'astérisque à la connexion | Ouvrir `/admin/connexion` | Aucun * après E-mail ni Mot de passe ; la connexion fonctionne comme avant | Conforme | ✅ | 22/12/2026 |

---

## Bilan de recette (à remplir avant le rendu)

- **Niveau livré** : **3** (palier 1 landing page et inscription, palier 2 outil organisatrice, palier 3 e-mails en mode test).
- **Tests OK** : 77 / 77 · **KO restants** : 0. Aucun test n'est en attente.
- **Tests retenus pour le rendu** : R05 (parcours principal), R11 (cas d'erreur : e-mail déjà inscrit), R29 (classement avec égalité départagée par le goût). R43 reprend le parcours complet de la démo.
- **Limites connues** :
  - Les e-mails sont en mode test : ils arrivent uniquement chez la développeuse (pas de nom de domaine vérifié dans Resend).
  - Le site en ligne et la version locale partagent la même base de données.
  - Le rappel n'est pas programmé : il part avec le bouton.
  - L'anonymat des galettes pour le jury se gère sur papier, pas dans l'outil.
  - Pas de liste d'attente, de désinscription en ligne ni de récupération de mot de passe.
  - Question ouverte : l'attribution des prix en cas d'égalité parfaite (note de cadrage, partie 5).
