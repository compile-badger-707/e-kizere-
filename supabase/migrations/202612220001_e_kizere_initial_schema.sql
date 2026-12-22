-- E-Kizere: single initial Supabase PostgreSQL schema
-- Apply once in the intended Supabase project's SQL Editor.
-- Public content is read-only to visitors; publishing/moderation is server-side only.
-- Counselling intake is intentionally minimal and private.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 80),
  preferred_language text not null default 'rw' check (preferred_language in ('rw','en','fr')),
  role text not null default 'member' check (role in ('member','moderator','admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  language text not null default 'rw' check (language in ('rw','en','fr')),
  status text not null default 'pending' check (status in ('pending','approved','hidden','removed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.community_reports (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  reason text not null check (char_length(reason) between 3 and 1000),
  created_at timestamptz not null default now(),
  unique (post_id, reporter_id)
);

create table if not exists public.learning_resources (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 180),
  summary text not null default '',
  body text not null,
  language text not null default 'rw' check (language in ('rw','en','fr')),
  category text not null,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  author_id uuid references public.profiles(id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.support_locations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  district text not null,
  address text,
  latitude double precision check (latitude between -90 and 90),
  longitude double precision check (longitude between -180 and 180),
  phone text,
  website text,
  verification_notes text,
  is_verified boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.counselling_requests (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references public.profiles(id) on delete cascade,
  preferred_language text not null default 'rw' check (preferred_language in ('rw','en','fr')),
  preferred_contact_method text not null check (preferred_contact_method in ('email','phone')),
  contact_value text not null check (char_length(contact_value) between 3 and 200),
  short_note text check (short_note is null or char_length(short_note) <= 1000),
  status text not null default 'submitted' check (status in ('submitted','reviewing','referred','closed','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.her_resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text not null default '',
  body text not null,
  language text not null default 'rw' check (language in ('rw','en','fr')),
  status text not null default 'draft' check (status in ('draft','published','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists community_posts_feed_idx on public.community_posts (status, created_at desc);
create index if not exists community_posts_author_idx on public.community_posts (author_id, created_at desc);
create index if not exists learning_resources_published_idx on public.learning_resources (status, language, published_at desc);
create index if not exists support_locations_public_idx on public.support_locations (is_published, is_verified);
create index if not exists counselling_requests_owner_idx on public.counselling_requests (requester_id, created_at desc);

-- Automatically create a basic profile after Supabase Auth signup.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''),
      nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
      'New member'
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Enable RLS on every application table.
alter table public.profiles enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_reports enable row level security;
alter table public.learning_resources enable row level security;
alter table public.support_locations enable row level security;
alter table public.counselling_requests enable row level security;
alter table public.her_resources enable row level security;

-- Re-runnable policy definitions.
drop policy if exists profiles_read_own on public.profiles;
create policy profiles_read_own on public.profiles
  for select to authenticated using (auth.uid() = id);

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update to authenticated using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists community_read_approved_or_own on public.community_posts;
create policy community_read_approved_or_own on public.community_posts
  for select to anon, authenticated
  using (status = 'approved' or auth.uid() = author_id);

drop policy if exists community_create_own_pending on public.community_posts;
create policy community_create_own_pending on public.community_posts
  for insert to authenticated
  with check (auth.uid() = author_id and status = 'pending');

drop policy if exists community_update_own_pending on public.community_posts;
create policy community_update_own_pending on public.community_posts
  for update to authenticated
  using (auth.uid() = author_id and status = 'pending')
  with check (auth.uid() = author_id and status = 'pending');

drop policy if exists reports_submit_as_self on public.community_reports;
create policy reports_submit_as_self on public.community_reports
  for insert to authenticated with check (auth.uid() = reporter_id);

drop policy if exists reports_read_own on public.community_reports;
create policy reports_read_own on public.community_reports
  for select to authenticated using (auth.uid() = reporter_id);

drop policy if exists learning_read_published on public.learning_resources;
create policy learning_read_published on public.learning_resources
  for select to anon, authenticated using (status = 'published');

drop policy if exists her_read_published on public.her_resources;
create policy her_read_published on public.her_resources
  for select to anon, authenticated using (status = 'published');

drop policy if exists support_locations_read_verified on public.support_locations;
create policy support_locations_read_verified on public.support_locations
  for select to anon, authenticated
  using (is_verified = true and is_published = true);

drop policy if exists counselling_create_own on public.counselling_requests;
create policy counselling_create_own on public.counselling_requests
  for insert to authenticated with check (auth.uid() = requester_id);

drop policy if exists counselling_read_own on public.counselling_requests;
create policy counselling_read_own on public.counselling_requests
  for select to authenticated using (auth.uid() = requester_id);

drop policy if exists counselling_cancel_own_submitted on public.counselling_requests;
create policy counselling_cancel_own_submitted on public.counselling_requests
  for update to authenticated
  using (auth.uid() = requester_id and status = 'submitted')
  with check (auth.uid() = requester_id and status = 'cancelled');

-- Explicit least-privilege table grants. Role and moderation changes stay server-side.
revoke all on public.profiles, public.community_posts, public.community_reports,
  public.learning_resources, public.support_locations,
  public.counselling_requests, public.her_resources from anon, authenticated;

grant select on public.profiles to authenticated;
grant update (display_name, preferred_language) on public.profiles to authenticated;

grant select on public.community_posts to anon, authenticated;
grant insert (author_id, body, language, status) on public.community_posts to authenticated;
grant update (body, language) on public.community_posts to authenticated;

grant select, insert on public.community_reports to authenticated;
grant select on public.learning_resources, public.support_locations, public.her_resources to anon, authenticated;
grant select, insert on public.counselling_requests to authenticated;
grant update (status) on public.counselling_requests to authenticated;

grant usage on schema public to anon, authenticated;
