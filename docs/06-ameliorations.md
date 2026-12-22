# Améliorations à prévoir — Le Four du Canal

Liste des évolutions possibles après le rendu. Chaque idée indique le besoin, la solution envisagée et les points d'attention.
Statut : 💡 Idée · 📋 Prévue · 🚧 En cours · ✅ Faite

## Priorité 1 — Données personnelles (RGPD)

### A1 — Rappel automatique de suppression des données, 30 jours après le concours 💡

**Besoin** : les données doivent être supprimées un mois après l'événement (règlement, section « Vos données »). Aujourd'hui, rien ne le rappelle à l'organisatrice.

**Solution envisagée** :
1. Le 10 février 2027, l'organisatrice reçoit un e-mail : « Le concours est passé depuis 30 jours. Veuillez supprimer ou anonymiser les données des participants. »
2. L'e-mail contient un bouton « Traiter les données » qui ouvre une page de l'outil (`/admin/donnees`).
3. Sur cette page, après connexion, elle choisit **Anonymiser** ou **Supprimer**, puis confirme.
4. Si rien n'est fait, un nouveau rappel part chaque semaine.

**Points d'attention** :
- Le bouton de l'e-mail **ouvre une page**, il ne supprime rien directement. Certaines messageries ouvrent les liens toutes seules pour les analyser : un lien qui supprime d'un clic pourrait tout effacer par erreur. La suppression demande donc la connexion et une confirmation.
- L'envoi à une date précise demande une tâche planifiée : Vercel Cron (une exécution par jour, offre gratuite) ou Supabase Cron.
- La date se règle dans `lib/concours.ts`, comme les autres dates.

**Anonymiser ou supprimer ?**

| Choix | Ce qui reste | Intérêt |
|-------|--------------|---------|
| Supprimer | Rien | Le plus simple et le plus sûr |
| Anonymiser | Les galettes, les notes et le classement, sans nom, e-mail, téléphone ni parent | Garder des statistiques (nombre d'inscrits, notes moyennes) pour préparer l'édition suivante |

Pour anonymiser, on remplace prénom, nom, e-mail, téléphone et données du parent par des valeurs vides ou « Participant 12 », et on supprime l'historique des e-mails.

### A2 — Suppression de l'historique des e-mails 💡

**Besoin** : une fois les envois vérifiés, pouvoir effacer l'historique de la page E-mails (il contient les adresses des participants).

**Solution envisagée** : sur `/admin/emails`, un bouton « Vider l'historique » (avec confirmation), et éventuellement une case par ligne pour supprimer un seul envoi.

**Points d'attention** :
- L'historique est la seule preuve qu'un rappel est bien parti. Il vaut mieux le vider après le concours, ou ne supprimer que les envois réussis.
- A1 règle aussi ce point : supprimer ou anonymiser les participants efface leur historique (suppression en cascade).

## Priorité 2 — Fiabilité

- **A3 — Base de test séparée** 💡 : un second projet Supabase pour la version locale, pour que les essais ne comptent plus dans le site en ligne.
- **A4 — Relancer un e-mail en échec** 💡 : un bouton « Renvoyer » sur les lignes en erreur de l'historique.
- **A5 — Envoi réel aux participants** 💡 : vérifier un nom de domaine dans Resend pour sortir du mode test.
- **A6 — Mot de passe oublié** 💡 : lien de réinitialisation fourni par Supabase Auth.
- **A7 — Journal des actions** 💡 : garder une trace des suppressions, dépôts et notes (date et action).

## Priorité 3 — Confort

- **A8 — Liste d'attente** 💡 quand les 30 places sont prises.
- **A9 — Désinscription en ligne** 💡 par un lien dans l'e-mail de confirmation.
- **A10 — Rappel programmé** 💡 la veille du concours, au lieu du bouton.
- **A11 — Rôle « juré »** 💡 si les jurés saisissent eux-mêmes leurs notes.
- **A12 — Version anglaise** 💡 de la page (séance bonus 14, abandonnée).
