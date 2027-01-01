-- Only where db/006_adverts.sql was run before December 31, 2026: today's 006 already has this. 3,000 looks a week is a target, not a promise (decided December 29, 2026): an advert ends on its last day,
-- with no extra weeks and no credit. Run once in Supabase's SQL editor. Changes one function, no table and no row.
create or replace function public.faberland_ad_tidy(p_today date) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.faberland_adverts set status = 'live', updated_at = pg_catalog.now()
    where status = 'approved' and starts_on <= p_today;
  update public.faberland_adverts set status = 'ended', updated_at = pg_catalog.now()
    where status = 'live' and runs_until < p_today;
end $$;
revoke all on function public.faberland_ad_tidy(date) from public, anon, authenticated, service_role;
