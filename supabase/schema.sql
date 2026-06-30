-- ============================================================
--  ARCHIVE63 — Supabase schema
--  Run this once in: Supabase Dashboard → SQL Editor → New query → Run
-- ============================================================

-- ---------- Tables ----------

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  brand text not null,
  price numeric not null default 0,
  original_price numeric,
  category text not null default 'Outerwear',
  condition text not null default 'New',
  sizes jsonb not null default '{"XS":true,"S":true,"M":true,"L":true,"XL":true}'::jsonb,
  description text default '',
  image text default '',
  hover_image text default '',
  is_new boolean default true,
  is_drop boolean default false,
  is_sold_out boolean default false,
  product_code text default '',
  fit_notes text default '',
  material text default '',
  created_at timestamptz default now()
);

create table if not exists public.drops (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  blurb text default '',
  image text default '',
  expires_at timestamptz not null,
  created_at timestamptz default now()
);

-- ---------- Row Level Security ----------
-- Anyone (anon) can READ the catalogue; only signed-in admins can WRITE.

alter table public.products enable row level security;
alter table public.drops enable row level security;

drop policy if exists "products_public_read" on public.products;
create policy "products_public_read" on public.products
  for select using (true);

drop policy if exists "products_admin_write" on public.products;
create policy "products_admin_write" on public.products
  for all to authenticated using (true) with check (true);

drop policy if exists "drops_public_read" on public.drops;
create policy "drops_public_read" on public.drops
  for select using (true);

drop policy if exists "drops_admin_write" on public.drops;
create policy "drops_admin_write" on public.drops
  for all to authenticated using (true) with check (true);

-- ---------- Storage bucket for image uploads ----------

insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media_public_read" on storage.objects;
create policy "media_public_read" on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists "media_admin_upload" on storage.objects;
create policy "media_admin_upload" on storage.objects
  for insert to authenticated with check (bucket_id = 'media');

drop policy if exists "media_admin_update" on storage.objects;
create policy "media_admin_update" on storage.objects
  for update to authenticated using (bucket_id = 'media');

drop policy if exists "media_admin_delete" on storage.objects;
create policy "media_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'media');

-- ============================================================
--  Next: run seed.sql to load the 16 demo pieces + sample drops
--  (optional), then create an admin user under
--  Authentication → Users → Add user.
-- ============================================================
