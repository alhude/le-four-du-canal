-- TEST R16 : efface uniquement les faux inscrits créés par remplir-30.sql.
delete from public.participants
where email like 'essai-remplissage-%@exemple.fr';

select count(*) as nombre_inscrits from public.participants;
