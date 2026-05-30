-- Create products table for Improve gaming peripherals store
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,
  price numeric(10, 2) not null,
  old_price numeric(10, 2),
  description text not null,
  short_description text,
  image_url text not null,
  specs jsonb default '{}'::jsonb,
  features text[] default array[]::text[],
  in_stock boolean default true,
  is_featured boolean default false,
  is_new boolean default false,
  rating numeric(2, 1) default 0,
  created_at timestamptz default now()
);

-- Enable row level security
alter table public.products enable row level security;

-- Allow anyone to read products (public catalog)
drop policy if exists "products_select_public" on public.products;
create policy "products_select_public"
  on public.products for select
  using (true);

-- Index for fast category filtering
create index if not exists products_category_idx on public.products (category);
create index if not exists products_slug_idx on public.products (slug);
