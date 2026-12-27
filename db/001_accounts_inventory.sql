-- Faberland accounts and inventory. Written only by a server holding the service key.
-- The wallet is the player's identity and owns everything. The email can change.
create table public.faberland_accounts (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete set null,
  email text not null unique check (email = lower(email) and position('@' in email) > 1),
  wallet text unique check (wallet ~ '^0x[0-9a-f]{40}$'),
  display_name text check (char_length(display_name) between 1 and 40),
  status text not null default 'active' check (status in ('active','suspended','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.faberland_items (
  sku text primary key check (char_length(sku) between 1 and 80),
  name text not null,
  kind text not null check (kind in ('wearable','weapon','car','key','furniture','currency','other')),
  is_unique boolean not null default false,
  tradable boolean not null default true,
  created_at timestamptz not null default now()
);
-- Things you can hold several of.
create table public.faberland_inventory (
  wallet text not null references public.faberland_accounts(wallet) on update cascade on delete restrict,
  sku text not null references public.faberland_items(sku),
  quantity integer not null check (quantity >= 0),
  equipped boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (wallet, sku)
);
create index faberland_inventory_sku on public.faberland_inventory(sku);
-- One-off things with their own state, such as a painted car or a weapon with its magazine.
create table public.faberland_unique_items (
  id uuid primary key default gen_random_uuid(),
  sku text not null references public.faberland_items(sku),
  wallet text references public.faberland_accounts(wallet) on update cascade on delete restrict,
  state jsonb not null default '{}'::jsonb,
  equipped boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index faberland_unique_items_wallet on public.faberland_unique_items(wallet);
create index faberland_unique_items_sku on public.faberland_unique_items(sku);
-- Every grant, removal and exchange. Rows can be added, never changed or deleted.
create table public.faberland_history (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  action text not null check (action in ('grant','remove','exchange')),
  sku text not null,
  item_id uuid,
  quantity integer not null check (quantity > 0),
  from_wallet text,
  to_wallet text,
  reason text not null,
  actor text not null,
  ref text not null unique
);
create index faberland_history_from on public.faberland_history(from_wallet, at desc);
create index faberland_history_to on public.faberland_history(to_wallet, at desc);

create function public.faberland_history_locked() returns trigger
language plpgsql set search_path = '' as $$
begin raise exception 'faberland_history is append-only'; end $$;
create trigger faberland_history_locked before update or delete on public.faberland_history
  for each row execute function public.faberland_history_locked();
create trigger faberland_history_no_truncate before truncate on public.faberland_history
  for each statement execute function public.faberland_history_locked();

-- One function moves everything, in a single transaction, so nothing is lost or doubled.
-- p_from null = grant, p_to null = removal, both = exchange. p_ref must be new for each move: sending
-- the same move twice does nothing the second time and returns false.
create function public.faberland_move(
  p_ref text, p_sku text, p_quantity integer, p_from text, p_to text,
  p_reason text, p_actor text, p_item_id uuid default null, p_state jsonb default '{}'::jsonb
) returns boolean language plpgsql security definer set search_path = '' as $$
declare
  v_item public.faberland_items; v_id uuid := p_item_id; v_action text; v_count int; v_old public.faberland_history;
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
  if v_action = 'exchange' and not v_item.tradable then raise exception 'this item cannot be exchanged'; end if;

  -- Lock both accounts in the same order every time.
  perform 1 from public.faberland_accounts where wallet in (p_from, p_to) order by wallet for update;
  select count(*) into v_count from public.faberland_accounts
    where wallet in (p_from, p_to) and (status = 'active' or v_action = 'remove');
  if v_count <> (p_from is not null)::int + (p_to is not null)::int then
    raise exception 'wallet not linked or account not active'; end if;

  if v_item.is_unique then
    if p_quantity <> 1 then raise exception 'one-off items move one at a time'; end if;
    if v_action = 'grant' then
      if p_item_id is not null then raise exception 'a new one-off item gets its own id'; end if;
      insert into public.faberland_unique_items(sku, wallet, state) values (p_sku, p_to, coalesce(p_state,'{}'::jsonb))
        returning id into v_id;
    else
      update public.faberland_unique_items set wallet = p_to, equipped = false, updated_at = now()
        where id = p_item_id and sku = p_sku and wallet = p_from;
      if not found then raise exception 'that wallet does not hold this item'; end if;
    end if;
  else
    if p_item_id is not null then raise exception 'this item has no single id'; end if;
    if p_from is not null then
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

-- Closed to players and to the website's public key.
alter table public.faberland_accounts enable row level security;
alter table public.faberland_items enable row level security;
alter table public.faberland_inventory enable row level security;
alter table public.faberland_unique_items enable row level security;
alter table public.faberland_history enable row level security;
revoke all on public.faberland_accounts, public.faberland_items, public.faberland_inventory,
  public.faberland_unique_items, public.faberland_history from public, anon, authenticated, service_role;
revoke all on function public.faberland_move(text,text,integer,text,text,text,text,uuid,jsonb) from public, anon, authenticated;
revoke all on function public.faberland_history_locked() from public, anon, authenticated;
-- The server can read everything and manage accounts and the item list. It can equip things and save their
-- state, but amounts and owners change only through faberland_move, so nothing skips the history.
grant select on public.faberland_accounts, public.faberland_items, public.faberland_inventory,
  public.faberland_unique_items, public.faberland_history to service_role;
grant insert, update on public.faberland_accounts, public.faberland_items to service_role;
grant update (equipped, updated_at) on public.faberland_inventory to service_role;
grant update (equipped, state, updated_at) on public.faberland_unique_items to service_role;
grant execute on function public.faberland_move(text,text,integer,text,text,text,text,uuid,jsonb) to service_role;
