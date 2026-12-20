-- Historique des e-mails envoyés (séance 10).
-- À coller dans Supabase : menu « SQL Editor », puis bouton « Run ».
-- Ajoute une table, sans toucher aux inscriptions ni aux notes.

create table public.envois_email (
  id uuid primary key default gen_random_uuid(),
  -- Supprimer un participant supprime aussi l'historique de ses e-mails.
  participant_id uuid not null references public.participants (id) on delete cascade,
  type text not null check (type in ('confirmation', 'rappel', 'resultats')),
  -- L'adresse du participant. En mode test, l'e-mail arrive chez la développeuse.
  destinataire text not null,
  statut text not null check (statut in ('envoye', 'erreur')),
  erreur text, -- Raison de l'échec, vide si tout va bien.
  envoye_le timestamptz not null default now()
);

create index envois_email_participant on public.envois_email (participant_id);

-- Sécurité : la table est fermée au public.
-- Seul le serveur du site, avec la clé secrète, peut y accéder.
alter table public.envois_email enable row level security;
revoke all on public.envois_email from anon, authenticated;
grant select, insert, update, delete on public.envois_email to service_role;
