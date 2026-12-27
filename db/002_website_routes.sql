-- What the website's routes call. Run once, after 001. Nothing here is open to players or to the public key.
-- Each function does one thing in one transaction, so a thing is never lost or doubled halfway.

-- The account of someone who has just proved an email address by a code. Made on the first visit.
-- The email can change: the account follows the person who signs in, not the address.
create function public.faberland_sign_in(p_user uuid, p_email text, p_name text default null) returns uuid
language plpgsql set search_path = '' as $$
declare v public.faberland_accounts; v_email text := pg_catalog.lower(p_email);
begin
  -- Nearly every call: nothing changed since last time.
  select * into v from public.faberland_accounts where auth_user_id = p_user and email = v_email;
  if found then return v.id; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('faberland-sign-in', 0));
  -- Somebody else's account still shows an address that is no longer theirs. It gets theirs back when they sign in.
  update public.faberland_accounts set email = id::text || '@moved.invalid', updated_at = now()
    where email = v_email and auth_user_id is not null and auth_user_id <> p_user;
  select * into v from public.faberland_accounts where auth_user_id = p_user;
  if found then
    if v.email <> v_email and exists (select 1 from public.faberland_accounts where email = v_email) then
      raise exception 'email belongs to another account'; end if;
    if v.email <> v_email then
      update public.faberland_accounts set email = v_email, updated_at = now() where id = v.id returning * into v; end if;
  else
    -- An account whose sign-in was removed and made again keeps its things.
    update public.faberland_accounts set auth_user_id = p_user, updated_at = now() where email = v_email returning * into v;
    if not found then
      insert into public.faberland_accounts(auth_user_id, email, display_name)
        values (p_user, v_email, nullif(pg_catalog.left(pg_catalog.btrim(coalesce(p_name, '')), 40), '')) returning * into v; end if;
  end if;
  return v.id;
end $$;

-- Who this account is and everything it owns, read in one go.
create function public.faberland_owned(p_account uuid) returns jsonb
language sql stable set search_path = '' as $$
  select pg_catalog.jsonb_build_object('id', a.id, 'name', a.display_name, 'wallet', a.wallet, 'status', a.status, 'user', a.auth_user_id,
    'items', coalesce((select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('sku', i.sku, 'name', t.name, 'kind', t.kind,
        'tradable', t.tradable, 'quantity', i.quantity, 'equipped', i.equipped) order by i.sku)
      from public.faberland_inventory i join public.faberland_items t on t.sku = i.sku where i.wallet = a.wallet and i.quantity > 0), '[]'::jsonb),
    'uniqueItems', coalesce((select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('itemId', u.id, 'sku', u.sku, 'name', t.name, 'kind', t.kind,
        'tradable', t.tradable, 'equipped', u.equipped, 'state', u.state) order by u.created_at, u.id)
      from public.faberland_unique_items u join public.faberland_items t on t.sku = u.sku where u.wallet = a.wallet), '[]'::jsonb))
  from public.faberland_accounts a where a.id = p_account
$$;

-- What was given, taken or exchanged, newest first. The other side is a name, never a wallet or an email.
create function public.faberland_history_of(p_account uuid, p_before bigint default null, p_limit integer default 50) returns jsonb
language sql stable set search_path = '' as $$
  select coalesce(pg_catalog.jsonb_agg(pg_catalog.to_jsonb(x) order by x.id desc), '[]'::jsonb) from (
    select h.id, h.at, h.action, h.sku, t.name, h.item_id as "itemId", h.quantity, h.reason,
      case when h.to_wallet = a.wallet then 'in' else 'out' end as direction, coalesce(o.display_name, '') as "with"
    from public.faberland_accounts a
    join public.faberland_history h on a.wallet in (h.from_wallet, h.to_wallet)
    left join public.faberland_items t on t.sku = h.sku
    left join public.faberland_accounts o on h.action = 'exchange' and o.id <> a.id and o.wallet in (h.from_wallet, h.to_wallet)
    where a.id = p_account and (p_before is null or h.id < p_before)
    order by h.id desc limit least(greatest(p_limit, 1), 100)) x
$$;

-- Wear or put away. Send p_item for a one-off thing, p_sku for the rest.
create function public.faberland_equip(p_account uuid, p_sku text, p_item uuid, p_on boolean) returns boolean
language plpgsql set search_path = '' as $$
declare v_wallet text;
begin
  select wallet into v_wallet from public.faberland_accounts where id = p_account and status = 'active';
  if p_item is not null then
    update public.faberland_unique_items set equipped = p_on, updated_at = now() where id = p_item and wallet = v_wallet;
  else
    update public.faberland_inventory set equipped = p_on, updated_at = now() where sku = p_sku and wallet = v_wallet and quantity > 0;
  end if;
  if not found then raise exception 'not owned'; end if;
  return true;
end $$;

-- Paint, attachments and the like, on a one-off thing.
create function public.faberland_save_state(p_account uuid, p_item uuid, p_state jsonb) returns boolean
language plpgsql set search_path = '' as $$
begin
  update public.faberland_unique_items u set state = p_state, updated_at = now()
    from public.faberland_accounts a where a.id = p_account and a.status = 'active' and u.id = p_item and u.wallet = a.wallet;
  if not found then raise exception 'not owned'; end if;
  return true;
end $$;

-- The game gives a reward or takes one away. False means this id was already done.
create function public.faberland_give(p_ref text, p_account uuid, p_action text, p_sku text, p_quantity integer, p_item uuid, p_reason text, p_actor text) returns boolean
language plpgsql set search_path = '' as $$
declare v_wallet text;
begin
  if p_action not in ('grant', 'remove') or p_action is null then raise exception 'unknown action'; end if;
  select wallet into v_wallet from public.faberland_accounts where id = p_account;
  if v_wallet is null then raise exception 'wallet not linked'; end if;
  return public.faberland_move(p_ref, p_sku, p_quantity, case when p_action = 'remove' then v_wallet end,
    case when p_action = 'grant' then v_wallet end, p_reason, p_actor, p_item);
end $$;

-- Two players exchange things: every line moves, or none does. Lines look like {"sku":"cap","quantity":1} or
-- {"sku":"car","quantity":1,"itemId":"..."}. False means this exchange was already done.
create function public.faberland_swap(p_ref text, p_from uuid, p_to uuid, p_give jsonb, p_want jsonb) returns boolean
language plpgsql set search_path = '' as $$
declare a text; b text; v_line jsonb; n integer := 0; v_done boolean; v_new integer := 0;
begin
  select wallet into a from public.faberland_accounts where id = p_from;
  select wallet into b from public.faberland_accounts where id = p_to;
  if a is null or b is null then raise exception 'wallet not linked'; end if;
  -- Lock both accounts first, in one order, so two exchanges at once wait for each other instead of colliding.
  perform 1 from public.faberland_accounts where wallet in (a, b) order by wallet for update;
  for v_line in select value from pg_catalog.jsonb_array_elements(p_give) with ordinality order by ordinality loop
    n := n + 1;
    v_done := public.faberland_move(p_ref || ':' || n, v_line->>'sku', (v_line->>'quantity')::integer, a, b, 'exchange', 'players', (v_line->>'itemId')::uuid);
    v_new := v_new + v_done::integer;
  end loop;
  for v_line in select value from pg_catalog.jsonb_array_elements(p_want) with ordinality order by ordinality loop
    n := n + 1;
    v_done := public.faberland_move(p_ref || ':' || n, v_line->>'sku', (v_line->>'quantity')::integer, b, a, 'exchange', 'players', (v_line->>'itemId')::uuid);
    v_new := v_new + v_done::integer;
  end loop;
  if n = 0 then raise exception 'nothing to exchange'; end if;
  return v_new > 0;
end $$;

-- Ties a wallet to the signed-in account. The website calls this only after the wallet has signed.
-- The wallet is the identity: if another account held it, that account's things and name move to this email, and the
-- empty account goes to the earlier email. An account that already has a different wallet is refused.
create function public.faberland_link_wallet(p_account uuid, p_wallet text) returns uuid
language plpgsql set search_path = '' as $$
declare me public.faberland_accounts; old public.faberland_accounts; w text := pg_catalog.lower(p_wallet);
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('faberland-sign-in', 0));
  select * into me from public.faberland_accounts where id = p_account for update;
  if not found or me.status <> 'active' then raise exception 'account not active'; end if;
  if me.wallet = w then return me.id; end if;
  if me.wallet is not null then raise exception 'this account already has a wallet'; end if;
  select * into old from public.faberland_accounts where wallet = w for update;
  if not found then update public.faberland_accounts set wallet = w, updated_at = now() where id = me.id; return me.id; end if;
  if old.status <> 'active' then raise exception 'account not active'; end if;
  update public.faberland_accounts set email = me.id::text || '@moved.invalid', auth_user_id = null, updated_at = now() where id = me.id;
  update public.faberland_accounts set email = me.email, auth_user_id = me.auth_user_id, updated_at = now() where id = old.id;
  update public.faberland_accounts set email = old.email, auth_user_id = old.auth_user_id, updated_at = now() where id = me.id;
  return old.id;
end $$;

do $$ declare f text; begin
  foreach f in array array['faberland_sign_in(uuid,text,text)', 'faberland_owned(uuid)', 'faberland_history_of(uuid,bigint,integer)',
    'faberland_equip(uuid,text,uuid,boolean)', 'faberland_save_state(uuid,uuid,jsonb)', 'faberland_give(text,uuid,text,text,integer,uuid,text,text)',
    'faberland_swap(text,uuid,uuid,jsonb,jsonb)', 'faberland_link_wallet(uuid,text)'] loop
    execute 'revoke all on function public.' || f || ' from public, anon, authenticated';
    execute 'grant execute on function public.' || f || ' to service_role';
  end loop;
end $$;
