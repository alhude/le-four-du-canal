# Note de cadrage — Le Four du Canal

*Cas pratique UNCODE SCHOOL — projet réalisé en vibe coding avec Claude Code.*

**État au 21 décembre 2026 : niveau 3 livré.** Les trois paliers sont terminés et vérifiés (voir la partie 11 et `docs/05-cahier-de-recette.md`).

## 1. Besoin compris

La pâtisserie indépendante **Le Four du Canal** organise un **concours amateur de galette des rois**. Elle veut :

1. une page qui présente le concours et recueille les inscriptions ;
2. un petit outil pour suivre les participants, saisir les notes du jury et afficher un classement ;
3. des e-mails liés à l'événement.

Son site actuel est sous WordPress. Elle ne savait pas s'il valait mieux y ajouter une page ou créer une page séparée.

## 2. Méthode de cadrage

Il n'y a pas de client réel. Les questions ci-dessous ont été posées et **les réponses sont des hypothèses** que j'ai choisies en jouant le rôle de la cliente. Elles sont signalées comme telles et pourraient être confirmées avec un vrai client.

## 3. Questions posées et réponses (hypothèses)

| # | Question | Réponse retenue |
|---|----------|-----------------|
| 1 | Où et quand a lieu le concours ? | À la boutique, le **samedi 9 janvier**. Dépôt des galettes à 10 h, dégustation du jury à 14 h, résultats à 17 h. |
| 2 | Qui peut participer ? | Les **amateurs uniquement**, majeurs ou mineurs. **Une galette par personne.** |
| 3 | Combien de places ? | **30 places maximum.** Le formulaire se ferme une fois complet. |
| 4 | L'inscription est-elle payante ? | Non, elle est **gratuite**. |
| 5 | Quelle est la date limite d'inscription ? | Le **dimanche 3 janvier à minuit**, ou plus tôt si les 30 places sont prises. |
| 6 | Quelles informations demander ? | Prénom, nom, e-mail, téléphone, nom de la galette, garniture (frangipane, pomme, autre). |
| 7 | Qui compose le jury ? | **3 jurés** : la pâtissière, un client fidèle et le chef d'un restaurant gastronomique voisin. |
| 8 | Quels sont les critères de notation ? | **4 critères notés sur 10** : goût, feuilletage et cuisson, aspect visuel, originalité. |
| 9 | Comment se calcule le classement ? | On fait la **moyenne des 3 jurés pour chaque critère**, puis on additionne les 4 moyennes pour obtenir un **total sur 40**. En cas d'égalité, **le meilleur score en goût l'emporte**. |
| 10 | Quels sont les prix ? | **1er** : un cours de pâtisserie dans le restaurant du chef, un repas pour 2 et la fève d'or. **2e** : un cours de pâtisserie dans le restaurant du chef. **3e** : des bons d'achat. |
| 11 | Quels e-mails envoyer ? | Une **confirmation** juste après l'inscription et un **rappel la veille** (le 8 janvier). En bonus, les **résultats** après le concours. |
| 12 | Page WordPress ou page séparée ? | Une **page séparée**. Le site WordPress ajoute un bouton ou un lien de menu qui pointe vers elle. |
| 13 | Qui accède à l'outil organisateur ? | **Un seul compte**, celui de l'organisatrice. Elle saisit les notes à partir des fiches papier du jury. |
| 14 | Le rappel part-il automatiquement ? | Non. Il est envoyé **avec un bouton** « Envoyer le rappel » dans l'outil. |

## 4. Points ajoutés lors du cadrage

- **Mineurs** : une case « J'ai moins de 18 ans » fait apparaître le nom et l'e-mail d'un parent, ainsi qu'une case d'autorisation parentale obligatoire.
- **RGPD** : une case obligatoire pour accepter le règlement et l'utilisation des données pour le concours. Les données sont supprimées après l'événement (*hypothèse* : un mois après).
- **Doublons** : une même adresse e-mail ne peut s'inscrire qu'une fois, puisque la règle est d'une galette par personne.

## 5. Hypothèses et inconnues

- Toutes les réponses du tableau sont des **hypothèses**, faute de client réel.
- **L'année** du concours et l'adresse exacte de la boutique sont fictives.
- Il n'y a **pas de liste d'attente** quand le concours est complet (amélioration possible).
- **Désinscription** : elle n'est pas gérée en ligne. Le participant contacte la boutique par e-mail.
- Le **règlement complet** sera un texte simple rédigé pour le prototype, sans validation juridique.

**Question ouverte (à confirmer avec la cliente)** : que faire en cas d'**égalité parfaite**, c'est-à-dire même total et même moyenne en goût ? La règle du concours ne prévoit pas ce cas. *En attendant*, l'outil affiche les galettes ex æquo, au même rang, et indique que l'attribution des prix est à décider avec le jury.

**Point à voir (amélioration possible)** : ajouter un **filtre dans la liste des participants**, pour afficher les galettes complètement notées, partiellement notées ou non notées. Prévu en bonus, à la séance 16.

## 6. Niveau choisi et livraison par paliers

**Objectif : niveau 3**, livré par paliers. Chaque palier est terminé et vérifié avant de commencer le suivant :

1. **Palier 1** : landing page et inscription (socle obligatoire).
2. **Palier 2** : outil organisatrice (participants, notes, classement).
3. **Palier 3** : e-mails (confirmation, rappel, résultats).

Si le temps manque, je rends le dernier palier terminé et je l'indique clairement.

**Niveau livré : 3.** Les trois paliers sont terminés.

## 7. Choix techniques

| Besoin | Outil | Pourquoi |
|--------|-------|----------|
| Site et outil | **Next.js** | C'est un standard du marché, et Claude Code le maîtrise très bien. La landing page et l'outil sont réunis dans un seul projet. |
| Base de données et connexion | **Supabase** | Les inscrits s'affichent dans un tableau proche d'Airtable. La connexion sécurisée de l'organisatrice est incluse. L'offre gratuite suffit. |
| E-mails | **Resend** | Il est simple à brancher. **Sans nom de domaine vérifié, il n'envoie qu'à ma propre adresse** : les envois sont donc réels, mais en environnement de test. |
| Mise en ligne | **Vercel** | Gratuit, il fournit l'URL de démonstration. |
| Sauvegarde du code | **GitHub** | Historique des versions et lien vers le code pour le rendu. |

## 8. Articulation avec WordPress

La landing page est hébergée à part (sur Vercel, et plus tard à une adresse comme `concours.lefourducanal.fr`). Sur WordPress, la cliente ajoute simplement un bouton sur la page d'accueil et un lien dans le menu. **Avantages** : aucun risque de casser le site existant, et la page peut être supprimée facilement après l'événement. **Limite** : le design est à harmoniser à la main avec le site.

## 9. Sécurité et limites du prototype

- L'outil organisatrice est protégé par **un identifiant et un mot de passe** (connexion Supabase). Il n'existe qu'un seul compte, sans gestion de rôles.
- Les données personnelles des participants ne sont visibles que dans l'outil protégé.
- Les e-mails partent **en mode test** : seule l'adresse de la développeuse les reçoit. C'est indiqué dans chaque e-mail, sur la page de confirmation, dans l'outil (page E-mails) et dans le README.
- Le prototype ne propose pas de paiement, de liste d'attente ni de désinscription en ligne.

## 10. Vérifications prévues

Les résultats sont notés dans `docs/05-cahier-de-recette.md`. Les quatre vérifications prévues ci-dessous sont conformes (tests R05, R07 à R11, R16, R17 et R28 à R30) :

1. Une inscription valide affiche une confirmation et apparaît dans la liste des participants.
2. Un e-mail invalide, un champ manquant ou un e-mail déjà inscrit affiche un message d'erreur clair.
3. Le formulaire se ferme à 30 inscrits ou après la date limite.
4. Le classement est correct sur un jeu de notes test, y compris en cas d'égalité.

## 11. Écarts et décisions en cours de projet

Ces choix ont été faits pendant la réalisation. Ils complètent ou ajustent le cadrage de départ.

- **Notes et dépôt** : seule une galette marquée « déposée » peut être notée, et son dépôt ne peut plus être annulé tant que des notes sont saisies.
- **Saisie des notes** : notes entières de 0 à 10, saisie possible en plusieurs fois. Après la 12e note, l'outil revient à la liste et propose la galette suivante.
- **Égalité parfaite** : les galettes sont classées ex æquo, et l'attribution des prix est à décider avec le jury (question ouverte, partie 5).
- **E-mail des résultats** : le podium donne seulement le classement, sans les prix. Chaque gagnant voit son prix dans son propre e-mail. Les résultats ne partent que quand toutes les galettes déposées sont notées.
- **Rappel** : envoyé avec un bouton, n'importe quel jour, et non programmé automatiquement pour la veille.
- **Numéro anonyme** : la page d'accueil annonçait un numéro anonyme par galette, que l'outil ne gère pas. La phrase a été remplacée par « le jury la goûtera sans connaître votre nom » : l'anonymat s'organise sur place, avec les fiches papier.
- **Historique des e-mails** : chaque envoi est noté, avec le nom du participant, son adresse et le résultat.
