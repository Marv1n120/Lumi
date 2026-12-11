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
-- Angemeldet gilt immer die eigene user_id. Ohne Anmeldung (nur über health_push, siehe unten) bleibt die der Funktion.
create or replace function public.records_touch() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  new.user_id := coalesce(auth.uid(), new.user_id);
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

-- ---------- Apple Health über einen Kurzbefehl ----------
-- Der Kurzbefehl schreibt mit einem persönlichen Schlüssel (nicht dem Passwort) die Werte eines Tages.
-- Gespeichert wird nur ein Prüfwert (SHA-256) des Schlüssels.
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.health_tokens (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  token_hash text not null unique,
  created_at timestamptz not null default now()
);
alter table public.health_tokens enable row level security;
revoke all on public.health_tokens from anon, authenticated;

create or replace function public.health_token_new() returns text
language plpgsql security definer set search_path = public, extensions as $$
declare t text;
begin
  if auth.uid() is null then raise exception 'nicht angemeldet' using errcode = '28000'; end if;
  t := encode(extensions.gen_random_bytes(18), 'hex');
  insert into public.health_tokens (user_id, token_hash) values (auth.uid(), encode(extensions.digest(t, 'sha256'), 'hex'))
  on conflict (user_id) do update set token_hash = excluded.token_hash, created_at = now();
  return t;
end $$;
revoke all on function public.health_token_new() from public, anon;
grant execute on function public.health_token_new() to authenticated;

create or replace function public.health_push(p_token text, p_text text) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare u uuid; d date; today date := (now() at time zone 'Europe/Berlin')::date; v jsonb := '{}'::jsonb; m text[]; f text;
begin
  select user_id into u from public.health_tokens where token_hash = encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex');
  if u is null then raise exception 'Schlüssel ungültig' using errcode = '28000'; end if;
  if p_text is null or char_length(p_text) > 1000 then raise exception 'Text fehlt oder zu lang' using errcode = '22023'; end if;
  m := regexp_match(p_text, 'd\s*=\s*(\d{4}-\d{2}-\d{2})');
  d := coalesce(m[1]::date, today);
  if d > today + 1 or d < today - 30 then raise exception 'Datum passt nicht' using errcode = '22023'; end if;
  foreach f in array array['steps', 'kcal', 'km', 'kg', 'sleep'] loop
    m := regexp_match(p_text, f || '\s*=\s*([0-9][^;]{0,29})');
    if m is not null then v := v || jsonb_build_object(f, m[1]); end if;
  end loop;
  if v = '{}'::jsonb then raise exception 'Keine Werte gefunden' using errcode = '22023'; end if;
  v := v || jsonb_build_object('t', floor(extract(epoch from now()) * 1000), 'src', 'auto');
  insert into public.records (user_id, k, data, deleted) values (u, 'h/' || to_char(d, 'YYYY-MM-DD'), v, false)
  on conflict (user_id, k) do update set data = case when records.deleted then excluded.data else coalesce(records.data, '{}'::jsonb) || excluded.data end, deleted = false;
  return 'ok ' || to_char(d, 'YYYY-MM-DD');
end $$;
revoke all on function public.health_push(text, text) from public;
grant execute on function public.health_push(text, text) to anon, authenticated;
