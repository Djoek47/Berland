-- Buying and selling. Run once, after 001 and 002. TEST MONEY ONLY until the website's code says otherwise (lib/solana.ts).
-- The things stay in faberland_inventory and faberland_unique_items, the one list of who owns what. Solana carries only the money.
-- A sale is: a listing holds the thing, an order holds it for one buyer, one Solana payment, then faberland_move, once.

-- 1. Solana addresses use capitals and small letters, and both count. The earlier kind (0x...) stays allowed.
alter table public.faberland_accounts drop constraint faberland_accounts_wallet_check;
alter table public.faberland_accounts add constraint faberland_accounts_wallet_check
  check (wallet ~ '^(0x[0-9a-f]{40}|[1-9A-HJ-NP-Za-km-z]{32,44})$');
-- When we paid to open this player's dollar account on Solana. We do that once for each player.
alter table public.faberland_accounts add column dollars_opened_at timestamptz;

create table public.faberland_listings (
  id uuid primary key,
  n bigint generated always as identity unique,
  seller text references public.faberland_accounts(wallet) on update cascade on delete restrict, -- null: Faberland itself
  sku text not null references public.faberland_items(sku),
  item_id uuid references public.faberland_unique_items(id) on delete restrict,
  state jsonb not null default '{}'::jsonb, -- how a new one-off thing from Faberland starts
  quantity integer not null check (quantity >= 0), -- not sold yet, held ones included
  reserved integer not null default 0 check (reserved >= 0), -- held for orders being paid
  price bigint not null check (price between 100000 and 10000000000 and price % 10000 = 0), -- millionths of a USDC for one, in whole cents: 0.10 to 10,000
  network text not null check (network in ('devnet', 'mainnet')),
  status text not null default 'open' check (status in ('open', 'ended')),
  created_at timestamptz not null default now(),
  check (reserved <= quantity),
  check (item_id is null or (seller is not null and quantity <= 1))
);
create index faberland_listings_seller on public.faberland_listings(seller, sku);
create index faberland_listings_open on public.faberland_listings(network, n desc) where status = 'open';
-- One thing can't be for sale twice.
create unique index faberland_listings_item on public.faberland_listings(item_id) where quantity > 0 and (status = 'open' or reserved > 0);

create table public.faberland_orders (
  id uuid primary key,
  listing uuid not null references public.faberland_listings(id),
  buyer text not null references public.faberland_accounts(wallet) on update cascade on delete restrict,
  quantity integer not null check (quantity > 0),
  total bigint not null check (total > 0),
  fee bigint not null check (fee >= 0 and fee <= total), -- Faberland's part of the total. The seller gets the rest.
  -- reserved: held, not paid. sent: one payment is on its way. paid: delivered. ended: not paid, let go.
  status text not null default 'reserved' check (status in ('reserved', 'sent', 'paid', 'ended')),
  tx text unique, -- the payment's own number on Solana, written down before the payment leaves
  last_height bigint, -- after this block the payment can never go through any more
  opens boolean not null default false,
  dead text[] not null default '{}', -- payments that provably never went through
  until timestamptz not null,
  created_at timestamptz not null default now(),
  sent_at timestamptz,
  paid_at timestamptz,
  check ((status in ('sent', 'paid')) = (tx is not null))
);
create index faberland_orders_buyer on public.faberland_orders(buyer, created_at desc);
create index faberland_orders_listing on public.faberland_orders(listing);
create index faberland_orders_live on public.faberland_orders(status, until) where status in ('reserved', 'sent');

-- How many of a thing this wallet has up for sale, and so can't move any other way.
create function public.faberland_listed(p_wallet text, p_sku text) returns integer
language sql stable set search_path = '' as $$
  select coalesce(sum(case when status = 'open' then quantity else reserved end), 0)::integer
    from public.faberland_listings where seller = p_wallet and sku = p_sku and item_id is null
$$;
create function public.faberland_is_listed(p_item uuid) returns boolean
language sql stable set search_path = '' as $$
  select exists (select 1 from public.faberland_listings where item_id = p_item and quantity > 0 and (status = 'open' or reserved > 0))
$$;

-- 2. Three functions from 001 and 002 again, each with one more rule.
-- New here: what is up for sale can't be exchanged or taken. A thing that is paid for is always delivered, even if an account was
-- put on hold in the seconds between, because the money has already moved ('market' is only ever passed by faberland_market_paid).
create or replace function public.faberland_move(
  p_ref text, p_sku text, p_quantity integer, p_from text, p_to text,
  p_reason text, p_actor text, p_item_id uuid default null, p_state jsonb default '{}'::jsonb
) returns boolean language plpgsql security definer set search_path = '' as $$
declare
  v_item public.faberland_items; v_id uuid := p_item_id; v_action text; v_count int; v_old public.faberland_history; v_paid boolean := p_actor = 'market';
begin
  if p_quantity is null or p_quantity < 1 then raise exception 'quantity must be 1 or more'; end if;
  if p_from is null and p_to is null then raise exception 'a wallet is needed'; end if;
  if p_from = p_to then raise exception 'the two wallets are the same'; end if;
  v_action := case when p_from is null then 'grant' when p_to is null then 'remove' else 'exchange' end;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_ref, 0));
  select * into v_old from public.faberland_history where ref = p_ref;
  if found then
    if v_old.sku = p_sku and v_old.quantity = p_quantity and v_old.from_wallet is not distinct from p_from
       and v_old.to_wallet is not distinct from p_to
       and (p_item_id is null or v_old.item_id = p_item_id) then return false; end if;
    raise exception 'ref already used for a different move';
  end if;

  select * into v_item from public.faberland_items where sku = p_sku;
  if not found then raise exception 'unknown item %', p_sku; end if;
  if v_action = 'exchange' and not v_item.tradable and not v_paid then raise exception 'this item cannot be exchanged'; end if;

  -- Lock both accounts in the same order every time.
  perform 1 from public.faberland_accounts where wallet in (p_from, p_to) order by wallet for update;
  select count(*) into v_count from public.faberland_accounts
    where wallet in (p_from, p_to) and (status = 'active' or v_action = 'remove' or v_paid);
  if v_count <> (p_from is not null)::int + (p_to is not null)::int then
    raise exception 'wallet not linked or account not active'; end if;

  if v_item.is_unique then
    if p_quantity <> 1 then raise exception 'one-off items move one at a time'; end if;
    if v_action = 'grant' then
      if p_item_id is not null then raise exception 'a new one-off item gets its own id'; end if;
      insert into public.faberland_unique_items(sku, wallet, state) values (p_sku, p_to, coalesce(p_state,'{}'::jsonb))
        returning id into v_id;
    else
      if public.faberland_is_listed(p_item_id) and exists (select 1 from public.faberland_unique_items where id = p_item_id and wallet = p_from)
        then raise exception 'this item is listed for sale'; end if;
      update public.faberland_unique_items set wallet = p_to, equipped = false, updated_at = now()
        where id = p_item_id and sku = p_sku and wallet = p_from;
      if not found then raise exception 'that wallet does not hold this item'; end if;
    end if;
  else
    if p_item_id is not null then raise exception 'this item has no single id'; end if;
    if p_from is not null then
      select i.quantity - public.faberland_listed(p_from, p_sku) into v_count from public.faberland_inventory i where i.wallet = p_from and i.sku = p_sku and i.quantity >= p_quantity;
      if found and v_count < p_quantity then raise exception 'this item is listed for sale'; end if;
      update public.faberland_inventory
        set quantity = quantity - p_quantity, equipped = equipped and quantity > p_quantity, updated_at = now()
        where wallet = p_from and sku = p_sku and quantity >= p_quantity;
      if not found then raise exception 'that wallet does not hold enough'; end if;
    end if;
    if p_to is not null then
      insert into public.faberland_inventory(wallet, sku, quantity) values (p_to, p_sku, p_quantity)
        on conflict (wallet, sku) do update
        set quantity = public.faberland_inventory.quantity + excluded.quantity, updated_at = now();
    end if;
  end if;

  insert into public.faberland_history(action, sku, item_id, quantity, from_wallet, to_wallet, reason, actor, ref)
    values (v_action, p_sku, v_id, p_quantity, p_from, p_to, p_reason, p_actor, p_ref);
  return true;
end $$;

-- New here: a thing that is up for sale keeps the look the buyer sees.
create or replace function public.faberland_save_state(p_account uuid, p_item uuid, p_state jsonb) returns boolean
language plpgsql set search_path = '' as $$
begin
  perform 1 from public.faberland_accounts where id = p_account for update;
  if public.faberland_is_listed(p_item) and exists (select 1 from public.faberland_unique_items u join public.faberland_accounts a on a.wallet = u.wallet where u.id = p_item and a.id = p_account)
    then raise exception 'this item is listed for sale'; end if;
  update public.faberland_unique_items u set state = p_state, updated_at = now()
    from public.faberland_accounts a where a.id = p_account and a.status = 'active' and u.id = p_item and u.wallet = a.wallet;
  if not found then raise exception 'not owned'; end if;
  return true;
end $$;

-- New here: only 0x addresses are turned into small letters. Doing that to a Solana address would make it someone else's.
create or replace function public.faberland_link_wallet(p_account uuid, p_wallet text) returns uuid
language plpgsql set search_path = '' as $$
declare me public.faberland_accounts; old public.faberland_accounts; w text := case when p_wallet ilike '0x%' then pg_catalog.lower(p_wallet) else p_wallet end;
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

-- 3. The market. Everybody locks in one order: listing, then order, then account.
create function public.faberland_market_see(p_order uuid) returns jsonb
language sql stable set search_path = '' as $$
  select pg_catalog.jsonb_build_object('id', o.id, 'status', o.status, 'listing', o.listing, 'buyer', o.buyer, 'seller', l.seller, 'sellerName', s.display_name,
    'sellerOpened', s.dollars_opened_at is not null, 'sku', l.sku, 'name', t.name, 'kind', t.kind, 'itemId', l.item_id, 'state', coalesce(u.state, l.state), 'quantity', o.quantity,
    'total', o.total, 'fee', o.fee, 'tx', o.tx, 'lastHeight', o.last_height, 'opens', o.opens, 'network', l.network, 'until', o.until, 'paidAt', o.paid_at)
  from public.faberland_orders o join public.faberland_listings l on l.id = o.listing join public.faberland_items t on t.sku = l.sku
    left join public.faberland_accounts s on s.wallet = l.seller left join public.faberland_unique_items u on u.id = l.item_id
  where o.id = p_order
$$;

create function public.faberland_market_listing(l public.faberland_listings) returns jsonb
language sql stable set search_path = '' as $$
  select pg_catalog.jsonb_build_object('id', l.id, 'n', l.n, 'sku', l.sku, 'name', t.name, 'kind', t.kind, 'itemId', l.item_id, 'state', coalesce(u.state, l.state),
    'available', case when l.status = 'open' then l.quantity - l.reserved else 0 end, 'held', l.reserved, 'price', l.price, 'status', l.status,
    'seller', case when s.id is not null then pg_catalog.jsonb_build_object('id', s.id, 'name', coalesce(s.display_name, '')) end)
  from public.faberland_items t left join public.faberland_accounts s on s.wallet = l.seller left join public.faberland_unique_items u on u.id = l.item_id
  where t.sku = l.sku
$$;

create function public.faberland_market_list(p_network text, p_sku text default null, p_kind text default null, p_before bigint default null, p_limit integer default 40) returns jsonb
language sql stable set search_path = '' as $$
  select coalesce(pg_catalog.jsonb_agg(public.faberland_market_listing(x) order by x.n desc), '[]'::jsonb) from (
    select l.* from public.faberland_listings l join public.faberland_items t on t.sku = l.sku left join public.faberland_accounts s on s.wallet = l.seller
    where l.network = p_network and l.status = 'open' and l.quantity > l.reserved and (l.seller is null or s.status = 'active')
      and (p_sku is null or l.sku = p_sku) and (p_kind is null or t.kind = p_kind) and (p_before is null or l.n < p_before)
    order by l.n desc limit least(greatest(p_limit, 1), 100)) x
$$;

create function public.faberland_market_mine(p_account uuid, p_network text) returns jsonb
language sql stable set search_path = '' as $$
  select pg_catalog.jsonb_build_object(
    'listings', coalesce((select pg_catalog.jsonb_agg(public.faberland_market_listing(l) order by l.n desc) from public.faberland_listings l where l.seller = a.wallet and l.network = p_network and l.quantity > 0 and (l.status = 'open' or l.reserved > 0)), '[]'::jsonb),
    'orders', coalesce((select pg_catalog.jsonb_agg(public.faberland_market_see(x.id) order by x.created_at desc) from (select o.id, o.created_at from public.faberland_orders o join public.faberland_listings l on l.id = o.listing where l.network = p_network and (o.buyer = a.wallet or (l.seller = a.wallet and o.status = 'paid')) order by o.created_at desc limit 30) x), '[]'::jsonb))
  from public.faberland_accounts a where a.id = p_account
$$;

-- Puts a thing up for sale. It stays with the seller, who can go on using it but can't move or change it.
create function public.faberland_market_sell(p_id uuid, p_account uuid, p_sku text, p_quantity integer, p_item uuid, p_price bigint, p_network text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me public.faberland_accounts; t public.faberland_items; l public.faberland_listings; v_free integer;
begin
  if p_quantity is null or p_quantity < 1 then raise exception 'quantity must be 1 or more'; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_id::text, 1));
  select * into me from public.faberland_accounts where id = p_account for update;
  if me.wallet is null then raise exception 'wallet not linked'; end if;
  if me.status <> 'active' then raise exception 'account not active'; end if;
  select * into l from public.faberland_listings where id = p_id;
  if found then
    if l.seller = me.wallet and l.sku = p_sku and l.item_id is not distinct from p_item and l.price = p_price and l.network = p_network then return public.faberland_market_listing(l); end if;
    raise exception 'ref already used for a different move';
  end if;
  select * into t from public.faberland_items where sku = p_sku;
  if not found then raise exception 'unknown item %', p_sku; end if;
  -- Game money is not sold for real money.
  if not t.tradable or t.kind = 'currency' then raise exception 'this item cannot be exchanged'; end if;
  if (select count(*) from public.faberland_listings where seller = me.wallet and status = 'open') >= 100 then raise exception 'too many listings'; end if;
  if t.is_unique then
    if p_item is null or p_quantity <> 1 then raise exception 'one-off items move one at a time'; end if;
    if not exists (select 1 from public.faberland_unique_items where id = p_item and sku = p_sku and wallet = me.wallet) then raise exception 'not owned'; end if;
    if public.faberland_is_listed(p_item) then raise exception 'this item is listed for sale'; end if;
  else
    if p_item is not null then raise exception 'this item has no single id'; end if;
    select quantity into v_free from public.faberland_inventory where wallet = me.wallet and sku = p_sku;
    if coalesce(v_free, 0) < p_quantity then raise exception 'not owned'; end if;
    if v_free - public.faberland_listed(me.wallet, p_sku) < p_quantity then raise exception 'this item is listed for sale'; end if;
  end if;
  insert into public.faberland_listings(id, seller, sku, item_id, quantity, price, network) values (p_id, me.wallet, p_sku, p_item, p_quantity, p_price, p_network) returning * into l;
  return public.faberland_market_listing(l);
end $$;

-- Faberland's own shelf. Run by the owner, not by a player. A one-off thing is made when it is bought.
create function public.faberland_market_stock(p_id uuid, p_sku text, p_quantity integer, p_price bigint, p_network text, p_state jsonb default '{}'::jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare l public.faberland_listings;
begin
  if not exists (select 1 from public.faberland_items where sku = p_sku and kind <> 'currency') then raise exception 'unknown item %', p_sku; end if;
  insert into public.faberland_listings(id, sku, quantity, price, network, state) values (p_id, p_sku, p_quantity, p_price, p_network, p_state) returning * into l;
  return public.faberland_market_listing(l);
end $$;

-- Takes a listing down. One already being paid for goes through; the rest is free again at once.
create function public.faberland_market_end(p_listing uuid, p_account uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare l public.faberland_listings;
begin
  update public.faberland_listings set status = 'ended' where id = p_listing and seller = (select wallet from public.faberland_accounts where id = p_account) returning * into l;
  if not found then raise exception 'not owned'; end if;
  return public.faberland_market_listing(l);
end $$;

-- Lets go of what was held for someone who never paid. Never touches an order whose payment is on its way.
create function public.faberland_market_tidy(p_listing uuid default null) returns integer
language plpgsql security definer set search_path = '' as $$
declare v_listing uuid; v_n integer; v_all integer := 0;
begin
  for v_listing in select distinct listing from public.faberland_orders where status = 'reserved' and until < now() and (p_listing is null or listing = p_listing) limit 50 loop
    perform 1 from public.faberland_listings where id = v_listing for update skip locked;
    if not found then continue; end if;
    with gone as (update public.faberland_orders set status = 'ended' where listing = v_listing and status = 'reserved' and until < now() returning quantity)
      select coalesce(sum(quantity), 0) into v_n from gone;
    update public.faberland_listings set reserved = reserved - v_n where id = v_listing;
    v_all := v_all + v_n;
  end loop;
  return v_all;
end $$;

-- Holds the thing for one buyer for ten minutes.
create function public.faberland_market_order(p_id uuid, p_account uuid, p_listing uuid, p_quantity integer, p_fee_bps integer, p_network text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me public.faberland_accounts; l public.faberland_listings; o public.faberland_orders; v_total bigint;
begin
  if p_quantity is null or p_quantity < 1 then raise exception 'quantity must be 1 or more'; end if;
  if p_fee_bps is null or p_fee_bps not between 0 and 5000 then raise exception 'odd fee'; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_id::text, 2));
  perform public.faberland_market_tidy(p_listing);
  select * into l from public.faberland_listings where id = p_listing for update;
  if not found or l.network <> p_network then raise exception 'unknown item'; end if;
  select * into me from public.faberland_accounts where id = p_account for update;
  if me.wallet is null then raise exception 'wallet not linked'; end if;
  if me.status <> 'active' then raise exception 'account not active'; end if;
  select * into o from public.faberland_orders where id = p_id;
  if found then
    if o.buyer = me.wallet and o.listing = p_listing and o.quantity = p_quantity then return public.faberland_market_see(p_id); end if;
    raise exception 'ref already used for a different move';
  end if;
  if l.seller = me.wallet then raise exception 'the two wallets are the same'; end if;
  if l.seller is not null and not exists (select 1 from public.faberland_accounts where wallet = l.seller and status = 'active') then raise exception 'sold out'; end if;
  if l.status <> 'open' or l.quantity - l.reserved < p_quantity then raise exception 'sold out'; end if;
  if p_quantity > 1 and (select is_unique from public.faberland_items where sku = l.sku) then raise exception 'one-off items move one at a time'; end if;
  if (select count(*) from public.faberland_orders where buyer = me.wallet and status in ('reserved', 'sent')) >= 3 then raise exception 'too many open orders'; end if;
  -- Nobody can keep a thing off the market by holding it over and over.
  if (select count(*) from public.faberland_orders where buyer = me.wallet and listing = p_listing and status = 'ended' and created_at > now() - interval '1 day') >= 3 then raise exception 'too many open orders'; end if;
  v_total := l.price * p_quantity; -- Faberland's part is rounded down to a whole cent, in the seller's favour.
  insert into public.faberland_orders(id, listing, buyer, quantity, total, fee, until)
    values (p_id, p_listing, me.wallet, p_quantity, v_total, case when l.seller is null then v_total else v_total * p_fee_bps / 100000000 * 10000 end, now() + interval '10 minutes');
  update public.faberland_listings set reserved = reserved + p_quantity where id = p_listing;
  return public.faberland_market_see(p_id);
end $$;

-- The buyer changes their mind. Not possible once a payment is on its way.
create function public.faberland_market_cancel(p_order uuid, p_account uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_listing uuid; v_n integer;
begin
  select o.listing into v_listing from public.faberland_orders o join public.faberland_accounts a on a.wallet = o.buyer where o.id = p_order and a.id = p_account;
  if not found then raise exception 'not owned'; end if;
  perform 1 from public.faberland_listings where id = v_listing for update;
  update public.faberland_orders set status = 'ended' where id = p_order and status = 'reserved' returning quantity into v_n;
  if found then update public.faberland_listings set reserved = reserved - v_n where id = v_listing; end if;
  return public.faberland_market_see(p_order);
end $$;

-- Written down before our own signature leaves this server: from here on, only this one payment counts for the order.
create function public.faberland_market_sent(p_order uuid, p_tx text, p_height bigint, p_opens boolean) returns boolean
language plpgsql security definer set search_path = '' as $$
declare o public.faberland_orders; l public.faberland_listings;
begin
  select l2.* into l from public.faberland_listings l2 join public.faberland_orders o2 on o2.listing = l2.id where o2.id = p_order for update of l2;
  select * into o from public.faberland_orders where id = p_order for update;
  if not found then raise exception 'unknown item'; end if;
  if o.tx = p_tx then return false; end if;
  if o.status in ('sent', 'paid') then raise exception 'payment already on its way'; end if;
  -- Each failed try costs Faberland a tiny network fee, so there is an end to them.
  if o.status <> 'reserved' or o.until < now() or pg_catalog.cardinality(o.dead) >= 5 then raise exception 'order expired'; end if;
  -- The very same payment again, within one block: it already failed, so it needs to be made anew.
  if p_tx = any(o.dead) then raise exception 'payment too old'; end if;
  if exists (select 1 from public.faberland_accounts where wallet in (o.buyer, l.seller) and status <> 'active') then raise exception 'account not active'; end if;
  if p_opens then
    update public.faberland_accounts set dollars_opened_at = now() where wallet = l.seller and dollars_opened_at is null;
    if not found then raise exception 'seller has no dollar account'; end if;
  end if;
  update public.faberland_orders set status = 'sent', tx = p_tx, last_height = p_height, opens = p_opens, sent_at = now() where id = p_order;
  return true;
end $$;

-- This payment can never go through any more, or Solana refused it whole. No money moved. The buyer can try again while the time lasts.
create function public.faberland_market_dead(p_order uuid, p_tx text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare o public.faberland_orders; l public.faberland_listings; v_late boolean;
begin
  select l2.* into l from public.faberland_listings l2 join public.faberland_orders o2 on o2.listing = l2.id where o2.id = p_order for update of l2;
  select * into o from public.faberland_orders where id = p_order for update;
  if found and o.status = 'sent' and o.tx = p_tx then
    v_late := o.until < now();
    if o.opens then update public.faberland_accounts set dollars_opened_at = null where wallet = l.seller; end if;
    update public.faberland_orders set status = case when v_late then 'ended' else 'reserved' end, tx = null, last_height = null, opens = false, dead = dead || p_tx where id = p_order;
    if v_late then update public.faberland_listings set reserved = reserved - o.quantity where id = l.id; end if;
  end if;
  return public.faberland_market_see(p_order);
end $$;

-- Solana says this very payment is final. The thing changes hands here, in the same step, once, whoever asks and however often.
create function public.faberland_market_paid(p_order uuid, p_tx text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare o public.faberland_orders; l public.faberland_listings;
begin
  select l2.* into l from public.faberland_listings l2 join public.faberland_orders o2 on o2.listing = l2.id where o2.id = p_order for update of l2;
  select * into o from public.faberland_orders where id = p_order for update;
  if not found then raise exception 'unknown item'; end if;
  if o.tx is distinct from p_tx then raise exception 'not this order''s payment'; end if;
  if o.status = 'paid' then return false; end if;
  update public.faberland_listings set quantity = quantity - o.quantity, reserved = reserved - o.quantity, status = case when quantity = o.quantity then 'ended' else status end where id = l.id;
  if not public.faberland_move('order:' || o.id, l.sku, o.quantity, l.seller, o.buyer,
    case when l.network = 'mainnet' then 'Bought' else 'Bought with test money' end, 'market', l.item_id, l.state) then raise exception 'already moved'; end if;
  update public.faberland_orders set status = 'paid', paid_at = now() where id = p_order;
  return true;
end $$;

-- Orders whose payment left some time ago and has not been looked at since.
create function public.faberland_market_open(p_network text, p_seconds integer default 10) returns jsonb
language sql stable set search_path = '' as $$
  select coalesce(pg_catalog.jsonb_agg(x.id), '[]'::jsonb) from (select o.id from public.faberland_orders o join public.faberland_listings l on l.id = o.listing
    where o.status = 'sent' and l.network = p_network and o.sent_at < now() - pg_catalog.make_interval(secs => p_seconds) order by o.sent_at limit 10) x
$$;
-- Of these payments, the ones that belong to an order that was delivered or is still being checked.
create function public.faberland_market_known(p_txs jsonb) returns jsonb
language sql stable set search_path = '' as $$
  select coalesce(pg_catalog.jsonb_agg(o.tx), '[]'::jsonb) from public.faberland_orders o where o.tx in (select pg_catalog.jsonb_array_elements_text(p_txs))
$$;

-- What a player owns now also says how much of it is up for sale.
create or replace function public.faberland_owned(p_account uuid) returns jsonb
language sql stable set search_path = '' as $$
  select pg_catalog.jsonb_build_object('id', a.id, 'name', a.display_name, 'wallet', a.wallet, 'status', a.status, 'user', a.auth_user_id,
    'items', coalesce((select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('sku', i.sku, 'name', t.name, 'kind', t.kind,
        'tradable', t.tradable, 'quantity', i.quantity, 'equipped', i.equipped, 'listed', public.faberland_listed(i.wallet, i.sku)) order by i.sku)
      from public.faberland_inventory i join public.faberland_items t on t.sku = i.sku where i.wallet = a.wallet and i.quantity > 0), '[]'::jsonb),
    'uniqueItems', coalesce((select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('itemId', u.id, 'sku', u.sku, 'name', t.name, 'kind', t.kind,
        'tradable', t.tradable, 'equipped', u.equipped, 'state', u.state, 'listed', public.faberland_is_listed(u.id)) order by u.created_at, u.id)
      from public.faberland_unique_items u join public.faberland_items t on t.sku = u.sku where u.wallet = a.wallet), '[]'::jsonb))
  from public.faberland_accounts a where a.id = p_account
$$;

-- 4. Only the website's server, and only through these functions: it can read the two tables, never write them by hand.
alter table public.faberland_listings enable row level security;
alter table public.faberland_orders enable row level security;
revoke all on public.faberland_listings, public.faberland_orders from public, anon, authenticated, service_role;
revoke all on sequence public.faberland_listings_n_seq from public, anon, authenticated, service_role;
grant select on public.faberland_listings, public.faberland_orders to service_role;
do $$ declare f text; begin
  foreach f in array array['faberland_listed(text,text)', 'faberland_is_listed(uuid)', 'faberland_market_see(uuid)', 'faberland_market_listing(public.faberland_listings)',
    'faberland_market_list(text,text,text,bigint,integer)', 'faberland_market_mine(uuid,text)', 'faberland_market_sell(uuid,uuid,text,integer,uuid,bigint,text)',
    'faberland_market_end(uuid,uuid)', 'faberland_market_tidy(uuid)', 'faberland_market_order(uuid,uuid,uuid,integer,integer,text)', 'faberland_market_cancel(uuid,uuid)',
    'faberland_market_sent(uuid,text,bigint,boolean)', 'faberland_market_dead(uuid,text)', 'faberland_market_paid(uuid,text)', 'faberland_market_open(text,integer)', 'faberland_market_known(jsonb)'] loop
    execute 'revoke all on function public.' || f || ' from public, anon, authenticated';
    execute 'grant execute on function public.' || f || ' to service_role';
  end loop;
end $$;
-- Filling Faberland's own shelf is the owner's, in Supabase's SQL editor.
revoke all on function public.faberland_market_stock(uuid,text,integer,bigint,text,jsonb) from public, anon, authenticated, service_role;
