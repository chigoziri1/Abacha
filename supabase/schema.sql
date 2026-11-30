-- AbachainLagos menu schema for Supabase
-- Run this once in the Supabase SQL editor.

create table if not exists public.categories (
  slug text primary key,
  name text not null,
  short text not null default '',
  emoji text not null default '🍽️',
  icon text not null default 'bowl',
  blurb text not null default '',
  image text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.menu_items (
  id text primary key,
  name text not null,
  category_slug text not null references public.categories(slug) on delete cascade,
  price numeric(12, 2) not null default 0 check (price >= 0),
  price_note text not null default '',
  price_label text not null default '',
  badge text not null default '',
  description text not null default '',
  image text not null default '',
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists menu_items_category_idx
  on public.menu_items(category_slug);

create index if not exists menu_items_sort_idx
  on public.menu_items(sort_order, created_at);

-- Only users listed here can edit the menu.
create table if not exists public.menu_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.menu_admins enable row level security;

create or replace function public.is_menu_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.menu_admins
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_menu_admin() from public;
grant execute on function public.is_menu_admin() to authenticated;

alter table public.categories enable row level security;
alter table public.menu_items enable row level security;

-- Everyone can read the menu.
drop policy if exists "Public can read categories" on public.categories;
create policy "Public can read categories"
  on public.categories for select
  using (true);

drop policy if exists "Public can read menu items" on public.menu_items;
create policy "Public can read menu items"
  on public.menu_items for select
  using (true);

-- Only signed-in admin users can change the menu.
drop policy if exists "Admins can manage categories" on public.categories;
create policy "Admins can manage categories"
  on public.categories for all
  to authenticated
  using (public.is_menu_admin())
  with check (public.is_menu_admin());

drop policy if exists "Admins can manage menu items" on public.menu_items;
create policy "Admins can manage menu items"
  on public.menu_items for all
  to authenticated
  using (public.is_menu_admin())
  with check (public.is_menu_admin());

-- RLS decides who may see/change rows; GRANT allows the roles to touch the
-- tables at all. Some projects do not get these automatically.
grant usage on schema public to anon, authenticated;
grant select on public.categories to anon, authenticated;
grant select on public.menu_items to anon, authenticated;
grant insert, update, delete on public.categories to authenticated;
grant insert, update, delete on public.menu_items to authenticated;

-- Public image bucket for dish/category photos.
insert into storage.buckets (id, name, public)
values ('menu-images', 'menu-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can read menu images" on storage.objects;
create policy "Public can read menu images"
  on storage.objects for select
  using (bucket_id = 'menu-images');

drop policy if exists "Admins can upload menu images" on storage.objects;
create policy "Admins can upload menu images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'menu-images' and public.is_menu_admin());

drop policy if exists "Admins can update menu images" on storage.objects;
create policy "Admins can update menu images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'menu-images' and public.is_menu_admin())
  with check (bucket_id = 'menu-images' and public.is_menu_admin());

drop policy if exists "Admins can delete menu images" on storage.objects;
create policy "Admins can delete menu images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'menu-images' and public.is_menu_admin());

-- Live updates for open customer/admin tabs.
do $$
begin
  alter publication supabase_realtime add table public.categories;
exception
  when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.menu_items;
exception
  when duplicate_object then null;
end $$;
