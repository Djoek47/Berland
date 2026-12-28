-- Property as NFTs. Run once, after 004. TEST NETWORK ONLY, like 004. It works the same as before until the website's NFTS_OPEN is set.
-- The rule: a piece of property is one NFT, and the NFT says whose it is. This table follows it. Before its NFT is made, the row here says so.
-- So at any moment exactly one of the two decides: nft_state 'none' or 'making' = this table, 'made' = Solana.
-- Things that only count (coins, ammo, materials) stay numbers in faberland_inventory.

-- 1. What exists
alter table public.faberland_items drop constraint faberland_items_kind_check;
alter table public.faberland_items add constraint faberland_items_kind_check
  check (kind in ('wearable', 'weapon', 'car', 'key', 'furniture', 'place', 'storage', 'currency', 'ammo', 'material', 'other'));
-- Property is never a number: every weapon, car, key, place and piece of clothing is its own thing.
alter table public.faberland_items add constraint faberland_items_property check (is_unique or kind in ('currency', 'ammo', 'material'));
alter table public.faberland_items add column room integer not null default 0 check (room between 0 and 100); -- how many things fit in it: a chest, a garage, a house
alter table public.faberland_items add column picture text check (picture ~ '^/[A-Za-z0-9_./-]{1,200}$');     -- on the website, for the wallet to show

-- 2. Each thing and its NFT
alter table public.faberland_unique_items
  add column nft text unique check (nft ~ '^[1-9A-HJ-NP-Za-km-z]{32,44}$'),
  add column vault text unique,                     -- the address inside this NFT where it keeps other NFTs
  add column nft_state text not null default 'none' check (nft_state in ('none', 'making', 'made', 'taking', 'gone')),
  add column outside text,                          -- whose it is, when that wallet belongs to no player here
  add column inside uuid references public.faberland_unique_items(id), -- packed in another NFT, and sold along with it
  add column laid_in uuid references public.faberland_unique_items(id), -- only lying there in the game. Not sold along
  add column seen_slot bigint not null default 0,   -- the moment on Solana our answer is from. An older look never overwrites a newer one
  add column seen_at timestamptz,
  add column tried_at timestamptz,
  add column record_at timestamptz not null default now(), -- when its paint and parts last changed here
  add column written_at timestamptz,                       -- up to when that is written on the NFT itself
  add constraint faberland_unique_items_nft check ((nft_state = 'none') = (nft is null)),
  add constraint faberland_unique_items_one_owner check (wallet is null or outside is null),
  add constraint faberland_unique_items_not_itself check (inside <> id and laid_in <> id);
create index faberland_unique_items_inside on public.faberland_unique_items(inside) where inside is not null;
create index faberland_unique_items_laid on public.faberland_unique_items(laid_in) where laid_in is not null;
create index faberland_unique_items_work on public.faberland_unique_items(nft_state, tried_at) where nft_state <> 'gone';
alter table public.faberland_accounts add column synced_at timestamptz;
alter table public.faberland_orders add column nft text unique, add column vault text; -- the NFT that will be made by this order's payment
alter table public.faberland_listings drop constraint faberland_listings_status_check;
alter table public.faberland_listings add constraint faberland_listings_status_check check (status in ('waiting', 'open', 'ended')); -- waiting: the seller's wallet has not said yes yet

create table public.faberland_chain (network text primary key check (network in ('devnet', 'mainnet')), collection text not null unique, made boolean not null default false);
-- What someone earned before they had a wallet. It becomes theirs for real the moment they connect one.
create table public.faberland_waiting (
  id bigint generated always as identity primary key,
  account uuid not null references public.faberland_accounts(id), sku text not null references public.faberland_items(sku), quantity integer not null check (quantity > 0),
  reason text not null, actor text not null, ref text not null unique, created_at timestamptz not null default now(), done_at timestamptz
);
create index faberland_waiting_open on public.faberland_waiting(account) where done_at is null;
-- Who may enter a place, besides its owner.
create table public.faberland_doors (
  id bigint generated always as identity primary key,
  place uuid not null references public.faberland_unique_items(id),
  kind text not null check (kind in ('public', 'guest', 'blocked', 'renter', 'key', 'collection')),
  account uuid references public.faberland_accounts(id), sku text references public.faberland_items(sku), collection text check (collection ~ '^[1-9A-HJ-NP-Za-km-z]{32,44}$'),
  until timestamptz, created_at timestamptz not null default now(),
  check ((kind in ('guest', 'blocked', 'renter')) = (account is not null)), check ((kind = 'key') = (sku is not null)), check ((kind = 'collection') = (collection is not null)), check (kind <> 'renter' or until is not null),
  unique nulls not distinct (place, kind, account, sku, collection)
);
create index faberland_doors_account on public.faberland_doors(account);

-- 3. One thing changes hands. The only place where the owner of an NFT is written.
create function public.faberland_nft_handed(p_item uuid, p_wallet text, p_outside text, p_inside uuid, p_slot bigint, p_reason text, p_actor text, p_ref text) returns void
language plpgsql security definer set search_path = '' as $$
declare u public.faberland_unique_items; a text; b text := coalesce(p_wallet, p_outside); c uuid;
begin
  select * into u from public.faberland_unique_items where id = p_item for update;
  a := coalesce(u.wallet, u.outside);
  update public.faberland_unique_items set wallet = p_wallet, outside = p_outside, inside = p_inside, seen_slot = greatest(seen_slot, p_slot), seen_at = now(),
    equipped = equipped and p_inside is null and a is not distinct from b, laid_in = case when p_inside is null and a is not distinct from b then laid_in end where id = p_item;
  if a is distinct from b then
    insert into public.faberland_history(action, sku, item_id, quantity, from_wallet, to_wallet, reason, actor, ref)
      values (case when a is null then 'grant' when b is null then 'remove' else 'exchange' end, u.sku, p_item, 1, a, b, p_reason, p_actor, p_ref) on conflict (ref) do nothing;
    -- A new owner starts with a clean guest list. Someone who paid rent stays until their last day.
    delete from public.faberland_doors where place = p_item and not (kind = 'renter' and until > now());
    update public.faberland_unique_items set laid_in = null where laid_in = p_item;
    update public.faberland_listings set status = 'ended' where item_id = p_item and status in ('open', 'waiting');
    for c in select id from public.faberland_unique_items where inside = p_item order by id loop
      perform public.faberland_nft_handed(c, p_wallet, p_outside, p_item, p_slot, p_reason, p_actor, p_ref || ':' || c);
    end loop;
  end if;
end $$;

-- What Solana says, written down: [{"nft", "owner" (null: destroyed), "slot"}]. Outer things first, then what is in them.
create function public.faberland_nft_seen(p_rows jsonb) returns integer
language plpgsql security definer set search_path = '' as $$
declare r jsonb; u public.faberland_unique_items; o public.faberland_unique_items; v_owner text; v_slot bigint; v_wallet text; n integer := 0;
begin
  for r in select value from pg_catalog.jsonb_array_elements(p_rows) with ordinality order by ordinality loop
    v_owner := r->>'owner'; v_slot := (r->>'slot')::bigint;
    select * into u from public.faberland_unique_items where nft = r->>'nft';
    if not found then continue; end if;
    -- The market locks listings before things. So do we.
    perform 1 from public.faberland_listings where item_id = u.id and status <> 'ended' order by id for update;
    select * into u from public.faberland_unique_items where id = u.id for update;
    if v_slot < u.seen_slot or u.nft_state in ('gone', 'none') then continue; end if;
    -- A payment for it is on its way: that order writes down the new owner itself, with its price.
    if exists (select 1 from public.faberland_orders x join public.faberland_listings l on l.id = x.listing where l.item_id = u.id and x.status = 'sent') then continue; end if;
    if v_owner is null then
      if u.nft_state = 'making' then continue; end if;
      perform public.faberland_nft_handed(u.id, null, null, null, v_slot, 'Its NFT was destroyed', 'solana', 'gone:' || u.nft);
      update public.faberland_unique_items set nft_state = 'gone' where id = u.id;
      n := n + 1; continue;
    end if;
    -- Being taken back by us: whose it is does not matter any more.
    if u.nft_state = 'taking' then continue; end if;
    if u.nft_state = 'making' then update public.faberland_unique_items set nft_state = 'made', written_at = tried_at where id = u.id; end if;
    select * into o from public.faberland_unique_items where vault = v_owner and id <> u.id;
    if found then perform public.faberland_nft_handed(u.id, o.wallet, o.outside, o.id, v_slot, 'Moved in a wallet', 'solana', 'seen:' || u.nft || ':' || v_slot);
    else
      select wallet into v_wallet from public.faberland_accounts where wallet = v_owner;
      perform public.faberland_nft_handed(u.id, v_wallet, case when v_wallet is null then v_owner end, null, v_slot, 'Moved in a wallet', 'solana', 'seen:' || u.nft || ':' || v_slot);
    end if;
    n := n + 1;
  end loop;
  return n;
end $$;
create function public.faberland_nft_synced(p_account uuid) returns void
language sql security definer set search_path = '' as $$ update public.faberland_accounts set synced_at = now() where id = p_account $$;
-- Our NFTs among these, and those we believe this wallet holds.
create function public.faberland_nft_known(p_wallet text, p_nfts jsonb default '[]') returns jsonb
language sql stable set search_path = '' as $$
  select coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('nft', u.nft, 'vault', case when t.room > 0 then u.vault end, 'ours', u.wallet is not distinct from p_wallet) order by u.inside nulls first, u.id), '[]'::jsonb)
  from public.faberland_unique_items u join public.faberland_items t on t.sku = u.sku
  where u.nft_state in ('making', 'made') and (u.wallet = p_wallet or u.nft in (select pg_catalog.jsonb_array_elements_text(p_nfts)))
$$;

-- 4. Making, writing and taking back NFTs: a list of work that is safe to do twice.
create function public.faberland_nft_home(p_network text, p_collection text, p_made boolean default false) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare h public.faberland_chain;
begin
  insert into public.faberland_chain(network, collection) values (p_network, p_collection) on conflict (network) do nothing;
  if p_made then update public.faberland_chain set made = true where network = p_network and collection = p_collection; end if;
  select * into h from public.faberland_chain where network = p_network;
  return pg_catalog.jsonb_build_object('collection', h.collection, 'made', h.made);
end $$;
create function public.faberland_nft_thing(p_item uuid) returns jsonb
language sql stable set search_path = '' as $$
  select pg_catalog.jsonb_build_object('id', u.id, 'sku', u.sku, 'name', t.name, 'kind', t.kind, 'picture', t.picture, 'room', t.room, 'tradable', t.tradable, 'state', u.state, 'wallet', u.wallet, 'nft', u.nft, 'vault', u.vault,
    'nftState', u.nft_state, 'inside', u.inside, 'recordAt', u.record_at, 'listed', public.faberland_is_listed(u.id),
    'contents', coalesce((select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('itemId', c.id, 'sku', c.sku, 'name', ct.name, 'nft', c.nft) order by c.id) from public.faberland_unique_items c join public.faberland_items ct on ct.sku = c.sku where c.inside = u.id), '[]'::jsonb))
  from public.faberland_unique_items u join public.faberland_items t on t.sku = u.sku where u.id = p_item
$$;
-- p_daily: at most this many new NFTs in a day, so a mistake can't empty the wallet that pays for them.
create function public.faberland_nft_todo(p_limit integer, p_daily integer) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v jsonb; v_left integer;
begin
  select p_daily - count(*) into v_left from public.faberland_unique_items where nft_state = 'made' and seen_at > now() - interval '1 day' and created_at > now() - interval '1 day';
  with pick as (
    select u.id, case when u.nft_state = 'taking' then 'take' when u.nft_state = 'made' then 'write' else 'make' end as what
    from public.faberland_unique_items u
    where (u.tried_at is null or u.tried_at < now() - interval '20 seconds') and (
      (u.nft_state in ('none', 'making') and u.wallet is not null and v_left > 0) or u.nft_state = 'taking'
      -- Paint is written once it has been left alone for two minutes, not at every brush stroke.
      or (u.nft_state = 'made' and (u.written_at is null or u.record_at > u.written_at) and u.record_at < now() - interval '2 minutes'))
    order by u.nft_state = 'made', u.created_at limit least(greatest(p_limit, 1), 20) for update skip locked),
  mark as (update public.faberland_unique_items u set tried_at = now() from pick where u.id = pick.id returning u.id)
  select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('what', pick.what, 'thing', public.faberland_nft_thing(pick.id))) into v from pick join mark on mark.id = pick.id;
  return coalesce(v, '[]'::jsonb);
end $$;
-- Before anything leaves for Solana: this thing will be that NFT, for good.
create function public.faberland_nft_start(p_item uuid, p_nft text, p_vault text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  update public.faberland_unique_items set nft = p_nft, vault = p_vault, nft_state = 'making' where id = p_item and wallet is not null and (nft_state = 'none' or (nft_state = 'making' and nft = p_nft));
  return found;
end $$;
create function public.faberland_nft_written(p_item uuid, p_record_at timestamptz) returns void
language sql security definer set search_path = '' as $$ update public.faberland_unique_items set written_at = p_record_at where id = p_item $$;

-- 5. Functions from 001, 002 and 004 again.
-- New here: a thing with an NFT moves only on Solana.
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
      if exists (select 1 from public.faberland_unique_items where id = p_item_id and wallet = p_from and nft_state <> 'none') then raise exception 'this item lives in a wallet'; end if;
      update public.faberland_unique_items set wallet = p_to, equipped = false, laid_in = null, updated_at = now()
        where id = p_item_id and sku = p_sku and wallet = p_from and nft_state = 'none';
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

-- New here: no wallet yet is no reason to miss a reward. And the game can take back only what is tied to one person, never someone's property.
create or replace function public.faberland_give(p_ref text, p_account uuid, p_action text, p_sku text, p_quantity integer, p_item uuid, p_reason text, p_actor text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare a public.faberland_accounts; w public.faberland_waiting; u public.faberland_unique_items;
begin
  if p_action not in ('grant', 'remove') or p_action is null then raise exception 'unknown action'; end if;
  select * into a from public.faberland_accounts where id = p_account for update;
  if not found then raise exception 'wallet not linked'; end if;
  select * into w from public.faberland_waiting where ref = p_ref;
  if found then
    if p_action = 'grant' and w.account = p_account and w.sku = p_sku and w.quantity = p_quantity then return false; end if;
    raise exception 'ref already used for a different move';
  end if;
  if a.wallet is null and p_action = 'grant' then
    if a.status <> 'active' then raise exception 'account not active'; end if;
    if p_quantity is null or p_quantity < 1 then raise exception 'quantity must be 1 or more'; end if;
    if not exists (select 1 from public.faberland_items where sku = p_sku) then raise exception 'unknown item %', p_sku; end if;
    if p_quantity > 1 and (select is_unique from public.faberland_items where sku = p_sku) then raise exception 'one-off items move one at a time'; end if;
    insert into public.faberland_waiting(account, sku, quantity, reason, actor, ref) values (p_account, p_sku, p_quantity, p_reason, p_actor, p_ref);
    return true;
  end if;
  if a.wallet is null then raise exception 'wallet not linked'; end if;
  if p_action = 'remove' and p_item is not null then
    if exists (select 1 from public.faberland_history where ref = p_ref and item_id = p_item) then return false; end if;
    select x.* into u from public.faberland_unique_items x join public.faberland_items t on t.sku = x.sku where x.id = p_item and x.wallet = a.wallet and x.sku = p_sku and x.nft_state = 'made' and not t.tradable for update of x;
    if found then
      perform public.faberland_nft_handed(p_item, null, null, null, u.seen_slot, p_reason, p_actor, p_ref);
      update public.faberland_unique_items set nft_state = 'taking', tried_at = null where id = p_item;
      return true;
    end if;
  end if;
  return public.faberland_move(p_ref, p_sku, p_quantity, case when p_action = 'remove' then a.wallet end,
    case when p_action = 'grant' then a.wallet end, p_reason, p_actor, p_item);
end $$;
-- What waited for this player's wallet goes into it.
create function public.faberland_settle_in(p_account uuid) returns integer
language plpgsql security definer set search_path = '' as $$
declare a public.faberland_accounts; w public.faberland_waiting; n integer := 0;
begin
  select * into a from public.faberland_accounts where id = p_account for update;
  if a.wallet is null or a.status <> 'active' then return 0; end if;
  for w in select * from public.faberland_waiting where account = p_account and done_at is null order by id for update loop
    perform public.faberland_move(w.ref, w.sku, w.quantity, null, a.wallet, w.reason, w.actor);
    update public.faberland_waiting set done_at = now() where id = w.id;
    n := n + 1;
  end loop;
  return n;
end $$;

-- New here: what is packed away can't be worn.
create or replace function public.faberland_equip(p_account uuid, p_sku text, p_item uuid, p_on boolean) returns boolean
language plpgsql set search_path = '' as $$
declare v_wallet text;
begin
  select wallet into v_wallet from public.faberland_accounts where id = p_account and status = 'active';
  if p_item is not null then
    if exists (select 1 from public.faberland_unique_items where id = p_item and wallet = v_wallet and inside is not null) then raise exception 'this item is packed'; end if;
    update public.faberland_unique_items set equipped = p_on, updated_at = now() where id = p_item and wallet = v_wallet;
  else
    update public.faberland_inventory set equipped = p_on, updated_at = now() where sku = p_sku and wallet = v_wallet and quantity > 0;
  end if;
  if not found then raise exception 'not owned'; end if;
  return true;
end $$;

-- New here: it notes when the look changed, so that the NFT gets it too.
create or replace function public.faberland_save_state(p_account uuid, p_item uuid, p_state jsonb) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  perform 1 from public.faberland_accounts where id = p_account for update;
  if public.faberland_is_listed(p_item) and exists (select 1 from public.faberland_unique_items u join public.faberland_accounts a on a.wallet = u.wallet where u.id = p_item and a.id = p_account)
    then raise exception 'this item is listed for sale'; end if;
  update public.faberland_unique_items u set state = p_state, updated_at = now(), record_at = case when u.state = p_state then u.record_at else now() end
    from public.faberland_accounts a where a.id = p_account and a.status = 'active' and u.id = p_item and u.wallet = a.wallet;
  if not found then raise exception 'not owned'; end if;
  return true;
end $$;

-- In the game, a thing lies in a chest or stands in a garage. Instant, free, and it says nothing about who owns it.
create function public.faberland_lay(p_account uuid, p_item uuid, p_in uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
declare a public.faberland_accounts; u public.faberland_unique_items; h public.faberland_unique_items; v_room integer;
begin
  select * into a from public.faberland_accounts where id = p_account and status = 'active' for update;
  select * into u from public.faberland_unique_items where id = p_item and wallet = a.wallet;
  if not found then raise exception 'not owned'; end if;
  if u.inside is not null then raise exception 'this item is packed'; end if;
  if p_in is not null then
    select * into h from public.faberland_unique_items where id = p_in and wallet = a.wallet;
    if not found then raise exception 'not owned'; end if;
    select room into v_room from public.faberland_items where sku = h.sku;
    if v_room = 0 or (select room from public.faberland_items where sku = u.sku) > 0 then raise exception 'does not fit'; end if;
    if (select count(*) from public.faberland_unique_items where (laid_in = p_in or inside = p_in) and id <> p_item) >= v_room then raise exception 'does not fit'; end if;
  end if;
  update public.faberland_unique_items set laid_in = p_in, equipped = equipped and p_in is null, updated_at = now() where id = p_item;
  return true;
end $$;

-- 6. The market, for things with an NFT. The thing never leaves the seller until the very payment that buys it.
create or replace function public.faberland_market_see(p_order uuid) returns jsonb
language sql stable set search_path = '' as $$
  select pg_catalog.jsonb_build_object('id', o.id, 'status', o.status, 'listing', o.listing, 'buyer', o.buyer, 'seller', l.seller, 'sellerName', s.display_name,
    'sellerOpened', s.dollars_opened_at is not null, 'sku', l.sku, 'name', t.name, 'kind', t.kind, 'itemId', l.item_id, 'state', coalesce(u.state, l.state), 'quantity', o.quantity,
    'total', o.total, 'fee', o.fee, 'tx', o.tx, 'lastHeight', o.last_height, 'opens', o.opens, 'network', l.network, 'until', o.until, 'paidAt', o.paid_at,
    'unique', t.is_unique, 'bound', not t.tradable, 'room', t.room, 'nft', coalesce(o.nft, u.nft), 'nftState', u.nft_state, 'vault', u.vault,
    'contents', coalesce((select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('itemId', c.id, 'name', ct.name, 'nft', c.nft) order by c.id) from public.faberland_unique_items c join public.faberland_items ct on ct.sku = c.sku where c.inside = l.item_id), '[]'::jsonb))
  from public.faberland_orders o join public.faberland_listings l on l.id = o.listing join public.faberland_items t on t.sku = l.sku
    left join public.faberland_accounts s on s.wallet = l.seller left join public.faberland_unique_items u on u.id = l.item_id
  where o.id = p_order
$$;
create or replace function public.faberland_market_listing(l public.faberland_listings) returns jsonb
language sql stable set search_path = '' as $$
  select pg_catalog.jsonb_build_object('id', l.id, 'n', l.n, 'sku', l.sku, 'name', t.name, 'kind', t.kind, 'itemId', l.item_id, 'state', coalesce(u.state, l.state),
    'available', case when l.status = 'open' then l.quantity - l.reserved else 0 end, 'held', l.reserved, 'price', l.price, 'status', l.status, 'unique', t.is_unique, 'nft', u.nft,
    'contents', coalesce((select pg_catalog.jsonb_agg(ct.name order by c.id) from public.faberland_unique_items c join public.faberland_items ct on ct.sku = c.sku where c.inside = l.item_id), '[]'::jsonb),
    'seller', case when s.id is not null then pg_catalog.jsonb_build_object('id', s.id, 'name', coalesce(s.display_name, '')) end)
  from public.faberland_items t left join public.faberland_accounts s on s.wallet = l.seller left join public.faberland_unique_items u on u.id = l.item_id
  where t.sku = l.sku
$$;
create function public.faberland_nft_sell(p_id uuid, p_account uuid, p_item uuid, p_price bigint, p_network text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare me public.faberland_accounts; t public.faberland_items; u public.faberland_unique_items; l public.faberland_listings;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_id::text, 1));
  select * into l from public.faberland_listings where id = p_id for update;
  select * into me from public.faberland_accounts where id = p_account for update;
  if me.wallet is null then raise exception 'wallet not linked'; end if;
  if me.status <> 'active' then raise exception 'account not active'; end if;
  if l.id is not null then
    if l.seller = me.wallet and l.item_id = p_item and l.price = p_price and l.network = p_network then return public.faberland_market_listing(l); end if;
    raise exception 'ref already used for a different move';
  end if;
  select * into u from public.faberland_unique_items where id = p_item and wallet = me.wallet;
  if not found then raise exception 'not owned'; end if;
  select * into t from public.faberland_items where sku = u.sku;
  if not t.tradable or t.kind = 'currency' then raise exception 'this item cannot be exchanged'; end if;
  if u.nft_state <> 'made' then raise exception 'nft not ready'; end if;
  if u.inside is not null then raise exception 'this item is packed'; end if;
  if public.faberland_is_listed(p_item) then raise exception 'this item is listed for sale'; end if;
  if (select count(*) from public.faberland_listings where seller = me.wallet and status = 'open') >= 100 then raise exception 'too many listings'; end if;
  update public.faberland_listings set status = 'ended' where item_id = p_item and status = 'waiting';
  insert into public.faberland_listings(id, seller, sku, item_id, quantity, price, network, status) values (p_id, me.wallet, u.sku, p_item, 1, p_price, p_network, 'waiting') returning * into l;
  return public.faberland_market_listing(l);
end $$;
-- Solana shows that the owner's wallet lets us hand this thing over: now it is really for sale.
create function public.faberland_nft_open(p_listing uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare l public.faberland_listings;
begin
  select * into l from public.faberland_listings where id = p_listing for update;
  if not found then raise exception 'unknown item'; end if;
  if l.status = 'waiting' then
    if public.faberland_is_listed(l.item_id) then raise exception 'this item is listed for sale'; end if;
    if not exists (select 1 from public.faberland_unique_items where id = l.item_id and wallet = l.seller and inside is null and nft_state = 'made') then raise exception 'not owned'; end if;
    update public.faberland_listings set status = 'open' where id = p_listing returning * into l;
  end if;
  return public.faberland_market_listing(l);
end $$;
create function public.faberland_nft_listing(p_listing uuid) returns jsonb
language sql stable set search_path = '' as $$ select public.faberland_market_listing(l) || pg_catalog.jsonb_build_object('wallet', l.seller, 'network', l.network, 'at', l.created_at) from public.faberland_listings l where l.id = p_listing $$;
-- Something of Faberland's own shelf: its NFT is made by the payment itself. Which one that will be is written down first.
create function public.faberland_nft_order(p_order uuid, p_nft text, p_vault text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  update public.faberland_orders set nft = p_nft, vault = p_vault where id = p_order and status = 'reserved' and (nft is null or nft = p_nft);
  return found;
end $$;

drop function public.faberland_market_paid(uuid, text);
create function public.faberland_market_paid(p_order uuid, p_tx text, p_slot bigint default 0) returns boolean
language plpgsql security definer set search_path = '' as $$
declare o public.faberland_orders; l public.faberland_listings; v_why text; v_state text;
begin
  select l2.* into l from public.faberland_listings l2 join public.faberland_orders o2 on o2.listing = l2.id where o2.id = p_order for update of l2;
  select * into o from public.faberland_orders where id = p_order for update;
  if not found then raise exception 'unknown item'; end if;
  if o.tx is distinct from p_tx then raise exception 'not this order''s payment'; end if;
  if o.status = 'paid' then return false; end if;
  v_why := case when l.network = 'mainnet' then 'Bought' else 'Bought with test money' end;
  select nft_state into v_state from public.faberland_unique_items where id = l.item_id;
  update public.faberland_listings set quantity = quantity - o.quantity, reserved = reserved - o.quantity, status = case when quantity = o.quantity then 'ended' else status end where id = l.id;
  if l.item_id is null and o.nft is not null then
    -- The payment made this NFT, in the buyer's wallet.
    insert into public.faberland_unique_items(id, sku, wallet, state, nft, vault, nft_state, seen_slot, seen_at, written_at) values (o.id, l.sku, null, l.state, o.nft, o.vault, 'made', p_slot, now(), null);
    perform public.faberland_nft_handed(o.id, o.buyer, null, null, p_slot, v_why, 'market', 'order:' || o.id);
  elsif v_state = 'made' then
    perform public.faberland_nft_handed(l.item_id, o.buyer, null, null, p_slot, v_why, 'market', 'order:' || o.id);
  elsif not public.faberland_move('order:' || o.id, l.sku, o.quantity, l.seller, o.buyer, v_why, 'market', l.item_id, l.state) then raise exception 'already moved'; end if;
  update public.faberland_orders set status = 'paid', paid_at = now() where id = p_order;
  return true;
end $$;
-- Also lets go of things put up for sale that no wallet ever confirmed.
create or replace function public.faberland_market_tidy(p_listing uuid default null) returns integer
language plpgsql security definer set search_path = '' as $$
declare v_listing uuid; v_n integer; v_all integer := 0;
begin
  if p_listing is null then
    update public.faberland_listings set status = 'ended' where id in (select id from public.faberland_listings where status = 'waiting' and created_at < now() - interval '15 minutes' for update skip locked); end if;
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

-- 7. Doors. The owner always gets in, then whoever rents. After that a blocked name loses, even with a key.
create function public.faberland_doors_of(p_account uuid, p_places jsonb) returns jsonb
language sql stable set search_path = '' as $$
  select coalesce(pg_catalog.jsonb_object_agg(p.id, case
      when a.id is null or a.status <> 'active' then '{"open": false, "why": "account"}'::jsonb
      when p.wallet = a.wallet then '{"open": true, "why": "owner"}'
      when exists (select 1 from public.faberland_doors d where d.place = p.id and d.kind = 'renter' and d.account = a.id and d.until > now()) then '{"open": true, "why": "renter"}'
      when exists (select 1 from public.faberland_doors d where d.place = p.id and d.kind = 'blocked' and d.account = a.id and (d.until is null or d.until > now())) then '{"open": false, "why": "blocked"}'
      when exists (select 1 from public.faberland_doors d where d.place = p.id and d.kind = 'public' and (d.until is null or d.until > now())) then '{"open": true, "why": "public"}'
      when exists (select 1 from public.faberland_doors d where d.place = p.id and d.kind = 'guest' and d.account = a.id and (d.until is null or d.until > now())) then '{"open": true, "why": "guest"}'
      when exists (select 1 from public.faberland_doors d where d.place = p.id and d.kind = 'key' and (d.until is null or d.until > now()) and (
          exists (select 1 from public.faberland_unique_items k where k.sku = d.sku and k.wallet = a.wallet)
          or exists (select 1 from public.faberland_inventory i where i.sku = d.sku and i.wallet = a.wallet and i.quantity > 0))) then '{"open": true, "why": "key"}'
      else pg_catalog.jsonb_build_object('open', false, 'why', 'private', 'ask', coalesce((select pg_catalog.jsonb_agg(d.collection) from public.faberland_doors d where d.place = p.id and d.kind = 'collection' and (d.until is null or d.until > now())), '[]'::jsonb)) end), '{}'::jsonb)
  from public.faberland_unique_items p join public.faberland_items t on t.sku = p.sku and t.kind = 'place' left join public.faberland_accounts a on a.id = p_account
  where p.id in (select value::uuid from pg_catalog.jsonb_array_elements_text(p_places))
$$;
-- The owner changes who may enter: p_on false takes the rule away. A renter can't be put out before their last day.
create function public.faberland_door_set(p_account uuid, p_place uuid, p_kind text, p_who uuid, p_sku text, p_collection text, p_until timestamptz, p_on boolean) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_old timestamptz;
begin
  perform 1 from public.faberland_unique_items p join public.faberland_items t on t.sku = p.sku and t.kind = 'place' join public.faberland_accounts a on a.wallet = p.wallet where p.id = p_place and a.id = p_account and a.status = 'active' for update of p;
  if not found then raise exception 'not owned'; end if;
  if p_kind = 'renter' then
    select until into v_old from public.faberland_doors where place = p_place and kind = 'renter' and account = p_who;
    if v_old > now() and (not p_on or p_until is null or p_until < v_old) then raise exception 'rented until then'; end if; end if;
  if (select count(*) from public.faberland_doors where place = p_place) >= 500 then raise exception 'too many listings'; end if;
  delete from public.faberland_doors where place = p_place and kind = p_kind and account is not distinct from p_who and sku is not distinct from p_sku and collection is not distinct from p_collection;
  if p_on then insert into public.faberland_doors(place, kind, account, sku, collection, until) values (p_place, p_kind, p_who, p_sku, p_collection, p_until); end if;
  return public.faberland_door_rules(p_account, p_place);
end $$;
create function public.faberland_door_rules(p_account uuid, p_place uuid) returns jsonb
language sql stable set search_path = '' as $$
  select coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_strip_nulls(pg_catalog.jsonb_build_object('kind', d.kind, 'player', d.account, 'name', x.display_name, 'sku', d.sku, 'collection', d.collection, 'until', d.until)) order by d.id), '[]'::jsonb)
  from public.faberland_doors d join public.faberland_unique_items p on p.id = d.place join public.faberland_accounts a on a.wallet = p.wallet and a.id = p_account left join public.faberland_accounts x on x.id = d.account where d.place = p_place
$$;

-- 8. What a player owns: now with each NFT, what is inside what, what still waits for a wallet, and how old Solana's answer is.
create or replace function public.faberland_owned(p_account uuid) returns jsonb
language sql stable set search_path = '' as $$
  select pg_catalog.jsonb_build_object('id', a.id, 'name', a.display_name, 'wallet', a.wallet, 'status', a.status, 'user', a.auth_user_id, 'syncedAt', a.synced_at,
    'items', coalesce((select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('sku', i.sku, 'name', t.name, 'kind', t.kind,
        'tradable', t.tradable, 'quantity', i.quantity, 'equipped', i.equipped, 'listed', public.faberland_listed(i.wallet, i.sku)) order by i.sku)
      from public.faberland_inventory i join public.faberland_items t on t.sku = i.sku where i.wallet = a.wallet and i.quantity > 0), '[]'::jsonb),
    'uniqueItems', coalesce((select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('itemId', u.id, 'sku', u.sku, 'name', t.name, 'kind', t.kind,
        'tradable', t.tradable, 'equipped', u.equipped, 'state', u.state, 'listed', public.faberland_is_listed(u.id), 'room', t.room, 'nft', case when u.nft_state = 'made' then u.nft end, 'inside', u.inside, 'laidIn', u.laid_in) order by u.created_at, u.id)
      from public.faberland_unique_items u join public.faberland_items t on t.sku = u.sku where u.wallet = a.wallet), '[]'::jsonb),
    'waiting', coalesce((select pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object('sku', w.sku, 'name', t.name, 'kind', t.kind, 'quantity', w.quantity) order by w.id)
      from public.faberland_waiting w join public.faberland_items t on t.sku = w.sku where w.account = a.id and w.done_at is null), '[]'::jsonb))
  from public.faberland_accounts a where a.id = p_account
$$;

-- 9. Only the website's server, and only through these functions.
do $$ declare f text; begin
  foreach f in array array['faberland_chain', 'faberland_waiting', 'faberland_doors'] loop
    execute 'alter table public.' || f || ' enable row level security';
    execute 'revoke all on public.' || f || ' from public, anon, authenticated, service_role';
    execute 'grant select on public.' || f || ' to service_role';
  end loop;
  foreach f in array array['faberland_waiting_id_seq', 'faberland_doors_id_seq'] loop execute 'revoke all on sequence public.' || f || ' from public, anon, authenticated, service_role'; end loop;
  foreach f in array array['faberland_nft_seen(jsonb)', 'faberland_nft_synced(uuid)', 'faberland_nft_known(text,jsonb)', 'faberland_nft_home(text,text,boolean)', 'faberland_nft_thing(uuid)', 'faberland_nft_todo(integer,integer)',
    'faberland_nft_start(uuid,text,text)', 'faberland_nft_written(uuid,timestamptz)', 'faberland_settle_in(uuid)', 'faberland_lay(uuid,uuid,uuid)', 'faberland_nft_sell(uuid,uuid,uuid,bigint,text)', 'faberland_nft_open(uuid)', 'faberland_nft_listing(uuid)',
    'faberland_nft_order(uuid,text,text)', 'faberland_market_paid(uuid,text,bigint)', 'faberland_doors_of(uuid,jsonb)', 'faberland_door_set(uuid,uuid,text,uuid,text,text,timestamptz,boolean)', 'faberland_door_rules(uuid,uuid)'] loop
    execute 'revoke all on function public.' || f || ' from public, anon, authenticated';
    execute 'grant execute on function public.' || f || ' to service_role';
  end loop;
  -- Only the functions above call this one.
  execute 'revoke all on function public.faberland_nft_handed(uuid,text,text,uuid,bigint,text,text,text) from public, anon, authenticated, service_role';
end $$;
-- The server used to be allowed to write a thing's look by hand. Now it goes through faberland_save_state only, so the NFT never misses it.
revoke update (state) on public.faberland_unique_items from service_role;
