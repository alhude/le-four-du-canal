# CLAUDE.md — Concours de galettes « Le Four du Canal »

## Contexte
Projet de formation (UNCODE SCHOOL). Je suis **grande débutante** en code : explique chaque étape simplement, en français, sans jargon inutile. Avant d'exécuter une commande importante, dis-moi en une phrase ce qu'elle fait.

Le projet : une landing page de concours de galettes des rois avec inscription, un outil organisatrice (participants, notes du jury, classement) et des e-mails (confirmation, rappel, résultats).

## Documents à lire
- `docs/01-note-de-cadrage.md` : besoin, règles du concours, hypothèses, niveau choisi
- `docs/02-user-stories-et-ecrans.md` : user stories avec critères d'acceptation, écrans, données
- `docs/03-plan-des-taches.md` : plan séance par séance (la séance en cours y est indiquée)
- `docs/04-design-system.md` : couleurs, polices, composants
- `docs/05-cahier-de-recette.md` : cahier de recette (tests manuels, à remplir à chaque séance)

## Stack
- Next.js (App Router, TypeScript) + Tailwind CSS
- Supabase : base de données et connexion de l'organisatrice (un seul compte)
- Resend : e-mails en **mode test** (envoi uniquement à mon adresse)
- Vercel : mise en ligne. GitHub : sauvegarde du code
- Machine : Chromebook, terminal Linux

## Règles de travail
1. **Une seule user story ou séance à la fois.** Commence toujours par un plan, et attends ma validation avant de coder.
2. Respecte le design system (`docs/04-design-system.md`) : n'invente pas de couleurs ni de polices.
3. Tous les textes visibles sont en **français, avec vouvoiement**.
4. Mobile d'abord : chaque écran doit être lisible à 375 px de large.
5. Formulaires : validation côté serveur aussi, message d'erreur sous chaque champ, saisie conservée en cas d'erreur.
6. **Honnêteté** : aucun bouton ne doit promettre une action absente. Si quelque chose est simulé ou en mode test, l'interface l'indique.
7. Secrets (clés Supabase, Resend) uniquement dans `.env.local`, jamais dans le code ni sur GitHub. Tiens `.env.example` à jour.
8. À la fin de chaque séance : propose-moi les tests manuels à faire, aide-moi à les noter dans `docs/05-cahier-de-recette.md`, puis fais un commit avec un message clair en français.
9. Garde le README à jour : comment lancer le projet, et ce qui fonctionne réellement.

## Règles métier clés
- 30 places maximum. Clôture le dimanche 3 janvier à minuit (heure de Paris) ou dès que c'est complet.
- Un e-mail = une inscription.
- Mineur : nom du parent, e-mail du parent et case d'autorisation obligatoires.
- Notes : 3 jurés × 4 critères (goût, feuilletage et cuisson, aspect visuel, originalité), de 0 à 10.
- Total sur 40 = somme des moyennes des jurés pour chaque critère. En cas d'égalité, le meilleur score en goût l'emporte. Une galette incomplètement notée n'est pas classée.

@AGENTS.md
