-- Table des inscriptions au concours (séance 4).
-- À coller dans Supabase : menu « SQL Editor », puis bouton « Run ».

create table public.participants (
  id uuid primary key default gen_random_uuid(),
  prenom text not null,
  nom text not null,
  -- « unique » : la base refuse deux inscriptions avec le même e-mail.
  -- L'e-mail est toujours enregistré en minuscules.
  email text not null unique check (email = lower(email)),
  telephone text not null,
  nom_galette text not null,
  garniture text not null check (garniture in ('frangipane', 'pomme', 'autre')),

  -- Mineurs : colonnes utilisées à partir de la séance 5.
  est_mineur boolean not null default false,
  parent_nom text,
  parent_email text,
  autorisation_parentale boolean not null default false,

  accepte_reglement boolean not null check (accepte_reglement),
  galette_deposee boolean not null default false,
  cree_le timestamptz not null default now(),

  -- Un mineur ne peut pas être enregistré sans parent ni autorisation.
  constraint mineur_autorise check (
    not est_mineur
    or (parent_nom is not null and parent_email is not null and autorisation_parentale)
  )
);

-- Sécurité : la table est fermée au public.
-- Seul le serveur du site, avec la clé secrète, peut y accéder.
alter table public.participants enable row level security;
revoke all on public.participants from anon, authenticated;
grant select, insert, update, delete on public.participants to service_role;
