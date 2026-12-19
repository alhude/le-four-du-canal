-- Limite de 30 inscrits (séance 5).
-- À coller dans Supabase : menu « SQL Editor », puis bouton « Run ».
-- Si vous changez ce nombre, changez aussi « placesMax » dans lib/concours.ts.

create or replace function public.verifier_places()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  -- Les inscriptions passent une par une : deux personnes qui valident
  -- en même temps ne peuvent pas prendre toutes les deux la dernière place.
  perform pg_advisory_xact_lock(20270109);
  if (select count(*) from public.participants) >= 30 then
    raise exception 'CONCOURS_COMPLET';
  end if;
  return new;
end;
$$;

drop trigger if exists limite_places on public.participants;
create trigger limite_places
  before insert on public.participants
  for each row execute function public.verifier_places();
