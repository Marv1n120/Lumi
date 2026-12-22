-- Lumi: gemeinsame Einkaufsliste (z. B. mit Partnerin oder Mitbewohner).
-- Einmal im Supabase "SQL Editor" ausführen (Anleitung: SETUP.md, Schritt "Gemeinsame Einkaufsliste"). Darf mehrfach ausgeführt werden.
-- Zugriff nur über die Funktionen unten. Sie prüfen, dass man Mitglied der Liste ist. Beitreten geht nur mit dem Einladungscode.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.lumi_lists (
  id         uuid primary key default gen_random_uuid(),
  code       text not null unique,
  created_at timestamptz not null default now()
);
create table if not exists public.lumi_list_members (
  list_id   uuid not null references public.lumi_lists(id) on delete cascade,
  user_id   uuid not null unique references auth.users(id) on delete cascade, -- jede Person in höchstens einer Liste
  name      text not null default '',
  joined_at timestamptz not null default now(),
  primary key (list_id, user_id)
);
create table if not exists public.lumi_list_items (
  list_id    uuid not null references public.lumi_lists(id) on delete cascade,
  id         text not null,
  data       jsonb,
  deleted    boolean not null default false,
  by_user    uuid,
  updated_at timestamptz not null default clock_timestamp(),
  primary key (list_id, id)
);
create index if not exists lumi_list_items_upd on public.lumi_list_items (list_id, updated_at);
create table if not exists public.lumi_list_tries (
  user_id uuid not null references auth.users(id) on delete cascade,
  at      timestamptz not null default now()
);
create index if not exists lumi_list_tries_u on public.lumi_list_tries (user_id, at);

alter table public.lumi_lists enable row level security;
alter table public.lumi_list_members enable row level security;
alter table public.lumi_list_items enable row level security;
alter table public.lumi_list_tries enable row level security;
revoke all on public.lumi_lists, public.lumi_list_members, public.lumi_list_items, public.lumi_list_tries from anon, authenticated;

create or replace function public.lumi_list_me() returns uuid
language sql stable security definer set search_path = public as $$
  select list_id from public.lumi_list_members where user_id = auth.uid()
$$;
revoke all on function public.lumi_list_me() from public, anon, authenticated;

-- Code, Mitglieder (Vorname, ob ich), optional eigenen Namen aktualisieren
create or replace function public.lumi_list_info(p_name text default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare l uuid; r jsonb;
begin
  if auth.uid() is null then raise exception 'nicht angemeldet' using errcode = '28000'; end if;
  l := public.lumi_list_me();
  if l is null then return null; end if;
  if p_name is not null and btrim(p_name) <> '' then
    update public.lumi_list_members set name = left(btrim(p_name), 40) where user_id = auth.uid();
  end if;
  select jsonb_build_object('code', li.code, 'members', coalesce((
    select jsonb_agg(jsonb_build_object('name', m.name, 'me', m.user_id = auth.uid()) order by m.joined_at)
    from public.lumi_list_members m where m.list_id = l), '[]'::jsonb))
  into r from public.lumi_lists li where li.id = l;
  return r;
end $$;

create or replace function public.lumi_list_newcode() returns text
language plpgsql volatile security definer set search_path = public, extensions as $$
declare a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; b bytea; i int;
begin
  loop
    b := extensions.gen_random_bytes(8); c := '';
    for i in 0..7 loop c := c || substr(a, 1 + (get_byte(b, i) % 32), 1); end loop;
    exit when not exists (select 1 from public.lumi_lists where code = c);
  end loop;
  return c;
end $$;
revoke all on function public.lumi_list_newcode() from public, anon, authenticated;

-- Verlassen: Liste wird gelöscht, wenn niemand mehr drin ist
create or replace function public.lumi_list_leave() returns void
language plpgsql security definer set search_path = public as $$
declare l uuid;
begin
  if auth.uid() is null then raise exception 'nicht angemeldet' using errcode = '28000'; end if;
  l := public.lumi_list_me(); if l is null then return; end if;
  delete from public.lumi_list_members where user_id = auth.uid();
  if not exists (select 1 from public.lumi_list_members where list_id = l) then delete from public.lumi_lists where id = l; end if;
end $$;

-- Neue gemeinsame Liste anlegen (wer schon in einer ist, bekommt deren Angaben)
create or replace function public.lumi_list_create(p_name text default '') returns jsonb
language plpgsql security definer set search_path = public as $$
declare l uuid;
begin
  if auth.uid() is null then raise exception 'nicht angemeldet' using errcode = '28000'; end if;
  if public.lumi_list_me() is null then
    insert into public.lumi_lists (code) values (public.lumi_list_newcode()) returning id into l;
    insert into public.lumi_list_members (list_id, user_id, name) values (l, auth.uid(), left(btrim(coalesce(p_name, '')), 40));
  end if;
  return public.lumi_list_info(p_name);
end $$;

-- Mit Code beitreten. Höchstens 10 Versuche pro Stunde, höchstens 6 Personen pro Liste.
create or replace function public.lumi_list_join(p_code text, p_name text default '') returns jsonb
language plpgsql security definer set search_path = public as $$
declare l uuid; c text := upper(regexp_replace(coalesce(p_code, ''), '[^A-Za-z0-9]', '', 'g'));
begin
  if auth.uid() is null then raise exception 'nicht angemeldet' using errcode = '28000'; end if;
  delete from public.lumi_list_tries where at < now() - interval '1 hour';
  -- Fehler als Antwort statt Ausnahme, damit der Versuch gezählt bleibt
  if (select count(*) from public.lumi_list_tries where user_id = auth.uid()) >= 10 then return jsonb_build_object('err', 'limit'); end if;
  insert into public.lumi_list_tries (user_id) values (auth.uid());
  select id into l from public.lumi_lists where code = c;
  if l is null then return jsonb_build_object('err', 'code'); end if;
  if public.lumi_list_me() = l then return public.lumi_list_info(p_name); end if;
  if (select count(*) from public.lumi_list_members where list_id = l) >= 6 then return jsonb_build_object('err', 'full'); end if;
  perform public.lumi_list_leave();
  insert into public.lumi_list_members (list_id, user_id, name) values (l, auth.uid(), left(btrim(coalesce(p_name, '')), 40));
  return public.lumi_list_info(p_name);
end $$;

-- Änderungen seit p_since holen. "now" ist der Stand für den nächsten Abruf.
create or replace function public.lumi_list_pull(p_since timestamptz default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare l uuid; t timestamptz := clock_timestamp();
begin
  if auth.uid() is null then raise exception 'nicht angemeldet' using errcode = '28000'; end if;
  l := public.lumi_list_me();
  if l is null then raise exception 'keine Liste' using errcode = 'P0001', hint = 'none'; end if;
  return jsonb_build_object('now', t, 'rows', coalesce((
    select jsonb_agg(jsonb_build_object('id', i.id, 'data', i.data, 'deleted', i.deleted, 'updated_at', i.updated_at) order by i.updated_at)
    from public.lumi_list_items i where i.list_id = l and (p_since is null or i.updated_at > p_since)), '[]'::jsonb));
end $$;

-- Einträge senden: [{id, data, deleted}], höchstens 300 pro Aufruf, je Eintrag höchstens 4 KB, höchstens 800 offene pro Liste
create or replace function public.lumi_list_push(p_rows jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare l uuid; r jsonb; n int;
begin
  if auth.uid() is null then raise exception 'nicht angemeldet' using errcode = '28000'; end if;
  l := public.lumi_list_me();
  if l is null then raise exception 'keine Liste' using errcode = 'P0001', hint = 'none'; end if;
  if jsonb_typeof(p_rows) <> 'array' or jsonb_array_length(p_rows) > 300 then raise exception 'zu viele Einträge' using errcode = '22023'; end if;
  for r in select * from jsonb_array_elements(p_rows) loop
    if char_length(coalesce(r->>'id', '')) not between 1 and 64 or octet_length(coalesce(r->'data', 'null'::jsonb)::text) > 4096 then
      raise exception 'Eintrag ungültig' using errcode = '22023';
    end if;
    insert into public.lumi_list_items (list_id, id, data, deleted, by_user, updated_at)
    values (l, r->>'id', case when coalesce((r->>'deleted')::boolean, false) then null else r->'data' end, coalesce((r->>'deleted')::boolean, false), auth.uid(), clock_timestamp())
    on conflict (list_id, id) do update set data = excluded.data, deleted = excluded.deleted, by_user = excluded.by_user, updated_at = excluded.updated_at;
  end loop;
  select count(*) into n from public.lumi_list_items where list_id = l and not deleted;
  if n > 800 then raise exception 'Liste zu lang' using errcode = 'P0001', hint = 'long'; end if;
  delete from public.lumi_list_items where list_id = l and deleted and updated_at < now() - interval '30 days';
  return jsonb_build_object('now', clock_timestamp());
end $$;

revoke all on function public.lumi_list_info(text), public.lumi_list_leave(), public.lumi_list_create(text), public.lumi_list_join(text, text), public.lumi_list_pull(timestamptz), public.lumi_list_push(jsonb) from public, anon;
grant execute on function public.lumi_list_info(text), public.lumi_list_leave(), public.lumi_list_create(text), public.lumi_list_join(text, text), public.lumi_list_pull(timestamptz), public.lumi_list_push(jsonb) to authenticated;
