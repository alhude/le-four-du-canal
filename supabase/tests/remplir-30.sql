-- TEST R16 : ajoute de faux inscrits pour arriver à 30.
-- Ensuite, effacez-les avec vider-essais.sql.
insert into public.participants
  (prenom, nom, email, telephone, nom_galette, garniture, accepte_reglement)
select
  'Essai', 'Numéro ' || n, 'essai-remplissage-' || n || '@exemple.fr',
  '0600000000', 'Galette d''essai ' || n, 'frangipane', true
from generate_series(
  1, 30 - (select count(*)::int from public.participants)
) as n
on conflict (email) do nothing;

select count(*) as nombre_inscrits from public.participants;
