-- Run once in Supabase SQL editor (project emaar-muscat-united).
create table if not exists public.property_overrides (
  id int primary key,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.property_overrides enable row level security;
drop policy if exists "public read property overrides" on public.property_overrides;
create policy "public read property overrides" on public.property_overrides for select using (true);
drop policy if exists "staff write property overrides" on public.property_overrides;
create policy "staff write property overrides" on public.property_overrides
  for all to authenticated using (true) with check (true);
-- Owner staff row (after creating owner@emu.om in Auth):
-- insert into public.staff_profiles (user_id, email, name, role)
-- select id, email, 'Owner', 'owner' from auth.users where email = 'owner@emu.om'
-- on conflict do nothing;
