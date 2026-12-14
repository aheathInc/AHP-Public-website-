-- A-HEALTH public website: news and announcements.
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- Safe to run again: every statement checks before it creates.

-- 1. Who may publish. Add an admin after creating their login under
--    Authentication -> Users -> Add user:
--      insert into public.admins (user_id, email)
--      select id, email from auth.users where email = 'person@example.com';
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

drop policy if exists "Admins can see the admin list" on public.admins;
create policy "Admins can see the admin list" on public.admins
  for select to authenticated using (public.is_admin());

-- 2. Posts. Visitors see published posts only; admins see and change everything.
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  kind text not null default 'news' check (kind in ('news', 'announcement')),
  title text not null check (char_length(title) between 1 and 200),
  summary text not null default '' check (char_length(summary) <= 400),
  body text not null default '' check (char_length(body) <= 50000),
  cover_url text,
  cover_alt text not null default '',
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  author_id uuid references auth.users (id) on delete set null default auth.uid()
);
create index if not exists posts_published_idx
  on public.posts (published, published_at desc);
alter table public.posts enable row level security;

create or replace function public.posts_touch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  if new.published and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;
drop trigger if exists posts_touch on public.posts;
create trigger posts_touch before insert or update on public.posts
  for each row execute function public.posts_touch();

drop policy if exists "Anyone can read published posts" on public.posts;
create policy "Anyone can read published posts" on public.posts
  for select to anon, authenticated using (published or public.is_admin());
drop policy if exists "Admins can add posts" on public.posts;
create policy "Admins can add posts" on public.posts
  for insert to authenticated with check (public.is_admin());
drop policy if exists "Admins can edit posts" on public.posts;
create policy "Admins can edit posts" on public.posts
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins can delete posts" on public.posts;
create policy "Admins can delete posts" on public.posts
  for delete to authenticated using (public.is_admin());

-- Newer Supabase projects don't grant table access to the API roles
-- automatically. Row-level security above still decides which rows each
-- role can see or change; these grants only open the tables to the API.
grant usage on schema public to anon, authenticated;
grant select on public.posts to anon, authenticated;
grant insert, update, delete on public.posts to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- 3. Images for posts: anyone can view, only admins can upload or remove.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('news-images', 'news-images', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

drop policy if exists "Admins can upload news images" on storage.objects;
create policy "Admins can upload news images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'news-images' and public.is_admin());
drop policy if exists "Admins can replace news images" on storage.objects;
create policy "Admins can replace news images" on storage.objects
  for update to authenticated
  using (bucket_id = 'news-images' and public.is_admin());
drop policy if exists "Admins can remove news images" on storage.objects;
create policy "Admins can remove news images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'news-images' and public.is_admin());
