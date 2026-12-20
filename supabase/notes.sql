-- Notes du jury (séance 8).
-- À coller dans Supabase : menu « SQL Editor », puis bouton « Run ».
-- Ajoute une table, sans toucher aux inscriptions.

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  -- « on delete cascade » : supprimer un participant supprime ses notes.
  participant_id uuid not null references public.participants (id) on delete cascade,
  jure text not null check (jure in ('patissiere', 'client', 'chef')),

  -- Nombres entiers de 0 à 10. Case vide (null) : pas encore noté.
  gout smallint check (gout between 0 and 10),
  feuilletage smallint check (feuilletage between 0 and 10),
  visuel smallint check (visuel between 0 and 10),
  originalite smallint check (originalite between 0 and 10),

  -- Une seule ligne par juré et par participant.
  unique (participant_id, jure)
);

-- Sécurité : la table est fermée au public.
-- Seul le serveur du site, avec la clé secrète, peut y accéder.
alter table public.notes enable row level security;
revoke all on public.notes from anon, authenticated;
grant select, insert, update, delete on public.notes to service_role;
