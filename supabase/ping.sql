-- Haelt das kostenlose Supabase-Projekt wach. Liest und schreibt keine Daten,
-- gibt nur die Uhrzeit des Servers zurueck. Einmal im SQL Editor ausfuehren.
create or replace function public.ping()
returns timestamptz
language sql
stable
set search_path = ''
as $$ select now() $$;

revoke all on function public.ping() from public;
grant execute on function public.ping() to anon;
