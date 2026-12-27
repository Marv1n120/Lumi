-- Lumi: Kalender-Abo für Skincare-Updates.
-- Einmal im Supabase "SQL Editor" ausführen (Anleitung: SETUP.md, Teil F). Darf mehrfach ausgeführt werden.
-- Gespeichert wird nur ein Prüfwert (SHA-256) des geheimen Links, nie der Link selbst.
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.lumi_cal_tokens (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  token_hash text not null unique,
  created_at timestamptz not null default now()
);
alter table public.lumi_cal_tokens enable row level security;
revoke all on public.lumi_cal_tokens from anon, authenticated;

create or replace function public.cal_token_new() returns text
language plpgsql security definer set search_path = public, extensions as $$
declare t text;
begin
  if auth.uid() is null then raise exception 'nicht angemeldet' using errcode = '28000'; end if;
  t := encode(extensions.gen_random_bytes(18), 'hex');
  insert into public.lumi_cal_tokens (user_id, token_hash) values (auth.uid(), encode(extensions.digest(t, 'sha256'), 'hex'))
  on conflict (user_id) do update set token_hash = excluded.token_hash, created_at = now();
  return t;
end $$;
revoke all on function public.cal_token_new() from public, anon;
grant execute on function public.cal_token_new() to authenticated;
