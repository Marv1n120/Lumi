-- Lumi: Datenbank für Konten und Abgleich zwischen Geräten.
-- Einmal im Supabase-Projekt unter "SQL Editor" ausführen (Anleitung: SETUP.md).
-- Darf mehrfach ausgeführt werden.

create table if not exists public.records (
  user_id    uuid not null references auth.users(id) on delete cascade default auth.uid(),
  k          text not null,
  data       jsonb,
  deleted    boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, k),
  constraint records_k_len check (char_length(k) between 1 and 200)
);

create index if not exists records_user_updated on public.records (user_id, updated_at);

-- Der Server setzt den Zeitstempel selbst, damit Uhren auf den Geräten keine Rolle spielen.
create or replace function public.records_touch() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  new.user_id := auth.uid();
  return new;
end $$;

drop trigger if exists records_touch on public.records;
create trigger records_touch before insert or update on public.records
for each row execute function public.records_touch();

-- Jede Person sieht und ändert nur ihre eigenen Einträge.
alter table public.records enable row level security;

drop policy if exists records_select on public.records;
drop policy if exists records_insert on public.records;
drop policy if exists records_update on public.records;
drop policy if exists records_delete on public.records;
create policy records_select on public.records for select to authenticated using (user_id = auth.uid());
create policy records_insert on public.records for insert to authenticated with check (user_id = auth.uid());
create policy records_update on public.records for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy records_delete on public.records for delete to authenticated using (user_id = auth.uid());

-- Neue Supabase-Projekte geben Tabellen nicht automatisch frei (sonst "Abgleich fehlgeschlagen").
grant select, insert, update, delete on public.records to authenticated;
revoke all on public.records from anon;
