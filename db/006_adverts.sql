-- Advert panels: who may show what, on which panel, from when to when, at what price, and how often it was seen.
-- Run once, after 001 and 002. Only this website's server may call these functions. No money moves here: the price is a record.
-- The game only reads what to show (faberland_ad_now) and sends daily totals (faberland_ad_count). Nothing records who looked.

-- 1. The ten places from faberland/ads/panels.json. Metres, Y up, the same axes as portals.json. `opening`: placed first.
create table public.faberland_ad_panels (
  id text primary key check (id ~ '^[a-z0-9-]{1,40}$'),
  egg text not null,
  place text not null,
  size text not null check (size in ('walk','drive','fly')),
  in_hub boolean not null,
  at numeric[] not null check (array_length(at, 1) = 3),
  turn numeric not null,
  scale numeric not null check (scale > 0),
  opening boolean not null default false
);
insert into public.faberland_ad_panels(id, egg, place, size, in_hub, at, turn, scale, opening) values
  ('hub-plaza-1', 'The Hub', 'Plaza 1', 'walk', true, '{36.07,0.09,-67.85}', -28.0, 1.0, true),
  ('hub-sky-1', 'The Hub', 'Over the road 1', 'fly', true, '{87.05,26.0,-18.5}', 12.0, 1.0, true),
  ('hub-ring-road', 'The Hub', 'Off the ring road', 'drive', true, '{-41.61,0.13,121.59}', -158.0, 1.0, true),
  ('hub-plaza-2', 'The Hub', 'Plaza 2', 'walk', true, '{-76.79,0.09,2.68}', 92.0, 1.0, false),
  ('hub-plaza-3', 'The Hub', 'Plaza 3', 'walk', true, '{57.1,0.09,51.42}', -132.0, 1.0, false),
  ('hub-sky-2', 'The Hub', 'Over the road 2', 'fly', true, '{-59.55,26.0,-66.14}', -48.0, 1.0, false),
  ('hub-sky-3', 'The Hub', 'Over the road 3', 'fly', true, '{-27.5,26.0,84.64}', 72.0, 1.0, false),
  ('desert-billboard-1', 'The Desert', 'Last Billboard 1', 'drive', false, '{-164.96,14.92,262.96}', 14.0, 0.9, false),
  ('desert-billboard-2', 'The Desert', 'Last Billboard 2', 'drive', false, '{-150.0,14.39,259.97}', 0.0, 0.9, false),
  ('desert-billboard-3', 'The Desert', 'Last Billboard 3', 'drive', false, '{-135.04,16.46,262.96}', -14.0, 0.9, false);

-- 2. Launch prices for one week, chosen by the owner on December 27, 2026. US cents, before tax. Change them here, in Supabase's SQL editor.
create table public.faberland_ad_prices (
  size text not null check (size in ('walk','drive','fly')),
  in_hub boolean not null,
  cents_a_week integer not null check (cents_a_week >= 0),
  primary key (size, in_hub)
);
insert into public.faberland_ad_prices values
  ('walk', true, 8000), ('walk', false, 5000), ('drive', true, 11000), ('drive', false, 7000), ('fly', true, 9000), ('fly', false, 6000);

-- 3. One advert. `draft` is a version waiting for a person's check. `shown` is the last approved one, which stays up while a
-- change waits. A version is {picture, kind, store, destination, product, light}.
-- status: sent and sent_back (never approved yet), approved (before its first day), live, ended, hidden.
create table public.faberland_adverts (
  id uuid primary key,
  panel_id text not null references public.faberland_ad_panels(id),
  advertiser text not null check (char_length(advertiser) between 1 and 120),
  contact text not null check (char_length(contact) between 3 and 200),
  own boolean not null default false,
  starts_on date not null,
  weeks integer not null check (weeks between 1 and 13),
  ends_on date not null,
  runs_until date not null,
  price_cents integer not null check (price_cents >= 0),
  status text not null check (status in ('sent','sent_back','approved','live','ended','hidden')),
  draft jsonb,
  draft_state text check (draft_state in ('waiting','sent_back')),
  shown jsonb,
  checked_by text,
  checked_at timestamptz,
  sent_back_reason text,
  hidden_reason text,
  credit_cents integer not null default 0 check (credit_cents >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_on = starts_on + weeks * 7 - 1 and runs_until >= ends_on),
  check ((draft is null) = (draft_state is null)),
  check (status not in ('approved','live') or shown is not null)
);
create index faberland_adverts_panel on public.faberland_adverts(panel_id, starts_on);

-- Three reports from different players hide an advert until the owner has looked. `who` is a hash, never an account.
create table public.faberland_ad_reports (
  advert_id uuid not null references public.faberland_adverts(id) on delete cascade,
  who text not null check (who ~ '^[0-9a-f]{32}$'),
  at timestamptz not null default now(),
  primary key (advert_id, who)
);

-- Daily totals only. No row anywhere says who looked, peeked or visited.
create table public.faberland_ad_daily (
  advert_id uuid not null references public.faberland_adverts(id) on delete cascade,
  day date not null,
  looks integer not null default 0 check (looks >= 0),
  peeks integer not null default 0 check (peeks >= 0),
  visits integer not null default 0 check (visits >= 0),
  primary key (advert_id, day)
);
-- Each batch of counts the game server sends, so sending one again never counts twice. Kept 30 days.
create table public.faberland_ad_batches (
  id text primary key check (id ~ '^[\w.:-]{1,80}$'),
  at timestamptz not null default now()
);

-- The owner's day, in Toronto.
create function public.faberland_ad_today() returns date
language sql stable set search_path = '' as $$ select (pg_catalog.now() at time zone 'America/Toronto')::date $$;

-- One week, or 10% off for 4 weeks or more, 20% off for 13. Faberland's own adverts cost nothing.
create function public.faberland_ad_price(p_panel text, p_weeks integer, p_own boolean default false) returns integer
language sql stable set search_path = '' as $$
  select case when p_own then 0 else pg_catalog.round(p.cents_a_week * p_weeks * case when p_weeks >= 13 then 0.8 when p_weeks >= 4 then 0.9 else 1 end)::integer end
  from public.faberland_ad_panels a join public.faberland_ad_prices p on p.size = a.size and p.in_hub = a.in_hub where a.id = p_panel
$$;

-- A version as the server sent it, checked once more here. Returns it with only the known keys.
create function public.faberland_ad_version(p jsonb) returns jsonb
language plpgsql immutable set search_path = '' as $$
declare v_light jsonb := p -> 'light';
begin
  if pg_catalog.jsonb_typeof(p) is distinct from 'object' then raise exception 'bad version'; end if;
  if coalesce(p ->> 'picture', '') !~ '^https://[^\s<>"'']{4,}$' or char_length(p ->> 'picture') > 500 then raise exception 'bad picture'; end if;
  if coalesce(p ->> 'kind', '') not in ('picture','clip') then raise exception 'bad kind'; end if;
  if char_length(coalesce(p ->> 'store', '')) not between 1 and 60 then raise exception 'bad store'; end if;
  if char_length(coalesce(p ->> 'destination', '')) not between 1 and 200 then raise exception 'bad destination'; end if;
  if char_length(coalesce(p ->> 'product', '')) > 120 then raise exception 'bad product'; end if;
  if v_light is not null and pg_catalog.jsonb_typeof(v_light) <> 'null' and (pg_catalog.jsonb_typeof(v_light) <> 'array' or pg_catalog.jsonb_array_length(v_light) <> 3
    or exists (select 1 from pg_catalog.jsonb_array_elements(v_light) e where pg_catalog.jsonb_typeof(e) <> 'number' or e::text::numeric not between 0 and 1)) then
    raise exception 'bad light'; end if;
  return pg_catalog.jsonb_build_object('picture', p ->> 'picture', 'kind', p ->> 'kind', 'store', p ->> 'store', 'destination', p ->> 'destination',
    'product', nullif(p ->> 'product', ''), 'light', case when pg_catalog.jsonb_typeof(v_light) = 'array' then v_light end);
end $$;

-- True when another paid advert holds this panel on any of these days. Faberland's own adverts never hold a panel:
-- they fill it while nobody has bought it.
create function public.faberland_ad_taken(p_panel text, p_from date, p_to date, p_not uuid) returns boolean
language sql stable set search_path = '' as $$
  select exists (select 1 from public.faberland_adverts a where a.panel_id = p_panel and a.id is distinct from p_not and not a.own
    and (a.status in ('approved','live') or (a.status = 'hidden' and a.shown is not null)) and a.starts_on <= p_to and a.runs_until >= p_from)
$$;

-- Starts and ends adverts by their dates. A paid week lasts until 3,000 looks are counted, for up to 4 weeks, as long as
-- nobody else has bought the panel for that day. If it still falls short, the missing part is written down as credit.
create function public.faberland_ad_tidy(p_today date) returns void
language plpgsql security definer set search_path = '' as $$
declare a public.faberland_adverts; v_looks bigint; v_goal bigint;
begin
  update public.faberland_adverts set status = 'live', updated_at = pg_catalog.now()
    where status = 'approved' and starts_on <= p_today;
  for a in select * from public.faberland_adverts where status = 'live' and runs_until < p_today for update loop
    select coalesce(sum(looks), 0) into v_looks from public.faberland_ad_daily where advert_id = a.id;
    v_goal := 3000 * a.weeks;
    if not a.own and v_looks < v_goal and p_today <= a.starts_on + a.weeks * 28 - 1
      and not public.faberland_ad_taken(a.panel_id, a.runs_until + 1, p_today, a.id) then
      update public.faberland_adverts set runs_until = p_today, updated_at = pg_catalog.now() where id = a.id;
    else
      update public.faberland_adverts set status = 'ended', updated_at = pg_catalog.now(),
        credit_cents = case when a.own or v_looks >= v_goal then 0 else pg_catalog.round(a.price_cents * (v_goal - v_looks)::numeric / v_goal)::integer end
        where id = a.id;
    end if;
  end loop;
end $$;

-- The owner, or an advertiser through the owner, sends an advert. p_id is new for each advert: sending it again changes nothing.
create function public.faberland_ad_send(p_id uuid, p_panel text, p_advertiser text, p_contact text, p_version jsonb, p_starts date, p_weeks integer,
  p_own boolean default false, p_today date default null) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_today date := coalesce(p_today, public.faberland_ad_today()); v_ends date := p_starts + p_weeks * 7 - 1;
begin
  if exists (select 1 from public.faberland_adverts where id = p_id) then return p_id; end if;
  if not exists (select 1 from public.faberland_ad_panels where id = p_panel) then raise exception 'unknown panel'; end if;
  if p_weeks is null or p_weeks not between 1 and 13 then raise exception 'bad weeks'; end if;
  if p_starts is null or p_starts < v_today or p_starts > v_today + 366 then raise exception 'bad start'; end if;
  if not coalesce(p_own, false) and public.faberland_ad_taken(p_panel, p_starts, v_ends, null) then raise exception 'panel taken'; end if;
  insert into public.faberland_adverts(id, panel_id, advertiser, contact, own, starts_on, weeks, ends_on, runs_until, price_cents, status, draft, draft_state)
    values (p_id, p_panel, pg_catalog.btrim(p_advertiser), pg_catalog.btrim(p_contact), coalesce(p_own, false), p_starts, p_weeks, v_ends, v_ends,
      public.faberland_ad_price(p_panel, p_weeks, coalesce(p_own, false)), 'sent', public.faberland_ad_version(p_version), 'waiting');
  return p_id;
end $$;

-- A new picture, store, destination or product goes back to a person's check. What was approved stays up meanwhile.
create function public.faberland_ad_change(p_id uuid, p_version jsonb) returns text
language plpgsql security definer set search_path = '' as $$
declare a public.faberland_adverts; v jsonb := public.faberland_ad_version(p_version);
begin
  select * into a from public.faberland_adverts where id = p_id for update;
  if not found then raise exception 'unknown advert'; end if;
  if a.status in ('ended','hidden') then raise exception 'advert is %', a.status; end if;
  if v = a.shown and a.draft is null then return a.status; end if;
  update public.faberland_adverts set draft = v, draft_state = 'waiting', sent_back_reason = null, updated_at = pg_catalog.now(),
    status = case when a.status in ('sent','sent_back') then 'sent' else a.status end where id = p_id returning status into a.status;
  return a.status;
end $$;

-- The owner's decision: approve, send_back (one sentence on what to change), hide, or unhide.
create function public.faberland_ad_decide(p_id uuid, p_action text, p_by text, p_reason text default null, p_today date default null) returns text
language plpgsql security definer set search_path = '' as $$
declare a public.faberland_adverts; v_today date := coalesce(p_today, public.faberland_ad_today()); v_reason text := nullif(pg_catalog.btrim(coalesce(p_reason, '')), '');
  v_by text := nullif(pg_catalog.left(pg_catalog.btrim(coalesce(p_by, '')), 60), '');
begin
  if v_by is null then raise exception 'say who checked it'; end if;
  perform public.faberland_ad_tidy(v_today);
  select * into a from public.faberland_adverts where id = p_id for update;
  if not found then raise exception 'unknown advert'; end if;
  if p_action = 'approve' then
    if a.draft is null then raise exception 'nothing to approve'; end if;
    if a.status in ('ended','hidden') then raise exception 'advert is %', a.status; end if;
    if a.runs_until < v_today then raise exception 'its dates are over'; end if;
    if not a.own and public.faberland_ad_taken(a.panel_id, a.starts_on, a.runs_until, a.id) then raise exception 'panel taken'; end if;
    update public.faberland_adverts set shown = a.draft, draft = null, draft_state = null, sent_back_reason = null, checked_by = v_by, checked_at = pg_catalog.now(),
      status = case when a.starts_on <= v_today then 'live' else 'approved' end, updated_at = pg_catalog.now() where id = p_id returning status into a.status;
  elsif p_action = 'send_back' then
    if a.draft is null or a.draft_state <> 'waiting' then raise exception 'nothing waiting'; end if;
    if v_reason is null or char_length(v_reason) > 240 then raise exception 'say in one sentence what to change'; end if;
    update public.faberland_adverts set draft_state = 'sent_back', sent_back_reason = v_reason, checked_by = v_by, checked_at = pg_catalog.now(),
      status = case when a.status = 'sent' then 'sent_back' else a.status end, updated_at = pg_catalog.now() where id = p_id returning status into a.status;
  elsif p_action = 'hide' then
    if a.status in ('hidden','ended') then return a.status; end if;
    update public.faberland_adverts set status = 'hidden', hidden_reason = coalesce(pg_catalog.left(v_reason, 240), 'hidden by ' || v_by), checked_by = v_by,
      checked_at = pg_catalog.now(), updated_at = pg_catalog.now() where id = p_id returning status into a.status;
  elsif p_action = 'unhide' then
    if a.status <> 'hidden' then return a.status; end if;
    -- The owner has looked, so the reports so far are answered.
    delete from public.faberland_ad_reports where advert_id = p_id;
    update public.faberland_adverts set hidden_reason = null, checked_by = v_by, checked_at = pg_catalog.now(), updated_at = pg_catalog.now(),
      status = case when a.shown is null then (case when a.draft_state = 'sent_back' then 'sent_back' else 'sent' end)
        when a.runs_until < v_today then 'ended' when a.starts_on <= v_today then 'live' else 'approved' end
      where id = p_id returning status into a.status;
  else raise exception 'unknown action'; end if;
  return a.status;
end $$;

-- A player reports an advert they can see. The third different player hides it.
create function public.faberland_ad_report(p_id uuid, p_who text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_status text; v_count integer;
begin
  select status into v_status from public.faberland_adverts where id = p_id for update;
  if not found then raise exception 'unknown advert'; end if;
  insert into public.faberland_ad_reports(advert_id, who) values (p_id, p_who) on conflict do nothing;
  select count(*) into v_count from public.faberland_ad_reports where advert_id = p_id;
  if v_count >= 3 and v_status in ('approved','live') then
    update public.faberland_adverts set status = 'hidden', hidden_reason = 'three players reported it', updated_at = pg_catalog.now() where id = p_id;
    v_status := 'hidden';
  end if;
  return pg_catalog.jsonb_build_object('hidden', v_status = 'hidden');
end $$;

-- The game server adds what it counted since its last batch: [{advert, looks, peeks, visits}], for today.
-- A batch id it already sent counts nothing. An advert the database doesn't know is left out and named.
create function public.faberland_ad_count(p_batch text, p_lines jsonb, p_today date default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_today date := coalesce(p_today, public.faberland_ad_today()); l jsonb; v_id uuid; v_unknown jsonb := '[]'::jsonb; n integer;
begin
  if pg_catalog.jsonb_typeof(p_lines) is distinct from 'array' or pg_catalog.jsonb_array_length(p_lines) not between 1 and 200 then raise exception 'bad lines'; end if;
  delete from public.faberland_ad_batches where at < pg_catalog.now() - interval '30 days';
  insert into public.faberland_ad_batches(id) values (p_batch) on conflict do nothing;
  get diagnostics n = row_count;
  if n = 0 then return pg_catalog.jsonb_build_object('repeated', true, 'unknown', '[]'::jsonb); end if;
  for l in select * from pg_catalog.jsonb_array_elements(p_lines) loop
    v_id := (l ->> 'advert')::uuid;
    if not exists (select 1 from public.faberland_adverts where id = v_id) then v_unknown := v_unknown || pg_catalog.to_jsonb(v_id); continue; end if;
    insert into public.faberland_ad_daily as d(advert_id, day, looks, peeks, visits)
      values (v_id, v_today, (l ->> 'looks')::integer, (l ->> 'peeks')::integer, (l ->> 'visits')::integer)
      on conflict (advert_id, day) do update set looks = d.looks + excluded.looks, peeks = d.peeks + excluded.peeks, visits = d.visits + excluded.visits;
  end loop;
  return pg_catalog.jsonb_build_object('repeated', false, 'unknown', v_unknown);
end $$;

-- What every panel shows today, for the game. A paid advert comes before one of Faberland's own. Nothing private in it.
create function public.faberland_ad_now(p_today date default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_today date := coalesce(p_today, public.faberland_ad_today()); v jsonb;
begin
  perform public.faberland_ad_tidy(v_today);
  select coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('id', p.id, 'egg', p.egg, 'place', p.place, 'size', p.size, 'at', p.at, 'turn', p.turn,
      'scale', p.scale, 'opening', p.opening, 'advert', (
        select pg_catalog.jsonb_build_object('id', a.id, 'until', a.runs_until, 'own', a.own) || a.shown
        from public.faberland_adverts a where a.panel_id = p.id and a.status = 'live' and a.starts_on <= v_today and a.runs_until >= v_today
        order by a.own, a.starts_on limit 1)) order by p.id), '[]'::jsonb) into v
  from public.faberland_ad_panels p;
  return v;
end $$;

-- Everything for the owner's page: panels with their prices, adverts newest first with their totals and reports.
create function public.faberland_ad_overview(p_today date default null) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_today date := coalesce(p_today, public.faberland_ad_today()); v jsonb;
begin
  perform public.faberland_ad_tidy(v_today);
  select pg_catalog.jsonb_build_object('today', v_today,
    'panels', (select coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('id', p.id, 'egg', p.egg, 'place', p.place, 'size', p.size, 'inHub', p.in_hub,
        'opening', p.opening, 'week', r.cents_a_week) order by p.egg desc, p.id), '[]'::jsonb)
      from public.faberland_ad_panels p join public.faberland_ad_prices r on r.size = p.size and r.in_hub = p.in_hub),
    'adverts', (select coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('id', a.id, 'panel', a.panel_id, 'advertiser', a.advertiser, 'contact', a.contact,
        'own', a.own, 'startsOn', a.starts_on, 'weeks', a.weeks, 'endsOn', a.ends_on, 'runsUntil', a.runs_until, 'price', a.price_cents, 'status', a.status,
        'draft', a.draft, 'draftState', a.draft_state, 'shown', a.shown, 'checkedBy', a.checked_by, 'checkedAt', a.checked_at, 'sentBack', a.sent_back_reason,
        'hiddenWhy', a.hidden_reason, 'credit', a.credit_cents, 'sentAt', a.created_at,
        'reports', (select count(*) from public.faberland_ad_reports r where r.advert_id = a.id),
        'total', (select pg_catalog.jsonb_build_object('looks', coalesce(sum(d.looks), 0), 'peeks', coalesce(sum(d.peeks), 0), 'visits', coalesce(sum(d.visits), 0))
          from public.faberland_ad_daily d where d.advert_id = a.id),
        'days', (select coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('day', d.day, 'looks', d.looks, 'peeks', d.peeks, 'visits', d.visits) order by d.day desc), '[]'::jsonb)
          from public.faberland_ad_daily d where d.advert_id = a.id and d.day > v_today - 14))
      order by a.created_at desc), '[]'::jsonb) from public.faberland_adverts a)) into v;
  return v;
end $$;

-- 4. Only the website's server, and only through these functions. It can read the tables, never write them by hand.
alter table public.faberland_ad_panels enable row level security;
alter table public.faberland_ad_prices enable row level security;
alter table public.faberland_adverts enable row level security;
alter table public.faberland_ad_reports enable row level security;
alter table public.faberland_ad_daily enable row level security;
alter table public.faberland_ad_batches enable row level security;
revoke all on public.faberland_ad_panels, public.faberland_ad_prices, public.faberland_adverts, public.faberland_ad_reports,
  public.faberland_ad_daily, public.faberland_ad_batches from public, anon, authenticated, service_role;
grant select on public.faberland_ad_panels, public.faberland_ad_prices, public.faberland_adverts, public.faberland_ad_daily to service_role;
do $$ declare f text; begin
  foreach f in array array['faberland_ad_today()', 'faberland_ad_price(text,integer,boolean)', 'faberland_ad_version(jsonb)', 'faberland_ad_taken(text,date,date,uuid)',
    'faberland_ad_tidy(date)'] loop
    execute 'revoke all on function public.' || f || ' from public, anon, authenticated, service_role';
  end loop;
  foreach f in array array['faberland_ad_send(uuid,text,text,text,jsonb,date,integer,boolean,date)', 'faberland_ad_change(uuid,jsonb)',
    'faberland_ad_decide(uuid,text,text,text,date)', 'faberland_ad_report(uuid,text)', 'faberland_ad_count(text,jsonb,date)',
    'faberland_ad_now(date)', 'faberland_ad_overview(date)'] loop
    execute 'revoke all on function public.' || f || ' from public, anon, authenticated';
    execute 'grant execute on function public.' || f || ' to service_role';
  end loop;
end $$;
