-- E-Kizere initial database foundation
-- Apply only after reviewing in the Supabase SQL Editor.
-- This migration creates structure and access policies; it does not insert real users,
-- providers, counselling records, or verified support locations.

create extension if not exists pgcrypto;

create type public.app_role as enum ('member', 'moderator', 'admin');
create type public.content_status as enum ('draft', 'published', 'archived');
create type public.moderation_status as enum ('pending', 'approved', 'hidden', 'removed');
create type public.counselling_request_status as enum ('submitted', 'reviewing', 'referred', 'closed', 'cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 80),
  preferred_language text not null default 'rw' check (preferred_language in ('rw','en','fr')),
  role public.app_role not null default 'member',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.community_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 5000),
  language text not null default 'rw' check (language in ('rw','en','fr')),
  status public.moderation_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.community_reports (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  reason text not null check (char_length(reason) between 3 and 1000),
  created_at timestamptz not null default now(),
  unique (post_id, reporter_id)
);

create table public.learning_resources (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 180),
  summary text not null default '',
  body text not null,
  language text not null default 'rw' check (language in ('rw','en','fr')),
  category text not null,
  status public.content_status not null default 'draft',
  author_id uuid references public.profiles(id) on delete set null,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Only publish locations after the provider and contact details are verified.
create table public.support_locations (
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

-- Keep counselling intake minimal. Do not store crisis narratives or medical records here.
create table public.counselling_requests (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references public.profiles(id) on delete cascade,
  preferred_language text not null default 'rw' check (preferred_language in ('rw','en','fr')),
  preferred_contact_method text not null check (preferred_contact_method in ('email','phone')),
  contact_value text not null check (char_length(contact_value) between 3 and 200),
  short_note text check (short_note is null or char_length(short_note) <= 1000),
  status public.counselling_request_status not null default 'submitted',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.her_resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text not null default '',
  body text not null,
  language text not null default 'rw' check (language in ('rw','en','fr')),
  status public.content_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index community_posts_feed_idx on public.community_posts (status, created_at desc);
create index learning_resources_published_idx on public.learning_resources (status, language, published_at desc);
create index support_locations_public_idx on public.support_locations (is_published, is_verified);
create index counselling_requests_owner_idx on public.counselling_requests (requester_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_reports enable row level security;
alter table public.learning_resources enable row level security;
alter table public.support_locations enable row level security;
alter table public.counselling_requests enable row level security;
alter table public.her_resources enable row level security;

-- Profiles: a member may read and update only their own profile.
create policy "profiles_read_own" on public.profiles for select to authenticated
  using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

-- Create a profile automatically when a new Auth user registers.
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
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), 'New member')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Community: members can create and view their own pending posts.
-- Public feed shows approved posts only.
create policy "community_read_approved_or_own" on public.community_posts for select
  using (status = 'approved' or auth.uid() = author_id);
create policy "community_create_own_pending" on public.community_posts for insert to authenticated
  with check (auth.uid() = author_id and status = 'pending');
create policy "community_update_own_pending" on public.community_posts for update to authenticated
  using (auth.uid() = author_id and status = 'pending')
  with check (auth.uid() = author_id and status = 'pending');

create policy "reports_submit_as_self" on public.community_reports for insert to authenticated
  with check (auth.uid() = reporter_id);
create policy "reports_read_own" on public.community_reports for select to authenticated
  using (auth.uid() = reporter_id);

-- Learning and HER content: published material is readable without login.
create policy "learning_read_published" on public.learning_resources for select
  using (status = 'published');
create policy "her_read_published" on public.her_resources for select
  using (status = 'published');

-- Only verified and published support locations are public.
create policy "support_locations_read_verified" on public.support_locations for select
  using (is_verified = true and is_published = true);

-- Counselling requests are private to the requester. Staff access must be added
-- later through a reviewed, least-privilege workflow (not a broad client policy).
create policy "counselling_create_own" on public.counselling_requests for insert to authenticated
  with check (auth.uid() = requester_id);
create policy "counselling_read_own" on public.counselling_requests for select to authenticated
  using (auth.uid() = requester_id);
create policy "counselling_cancel_own_submitted" on public.counselling_requests for update to authenticated
  using (auth.uid() = requester_id and status = 'submitted')
  with check (auth.uid() = requester_id and status = 'cancelled');

-- updated_at is maintained by the application for now.


-- Prevent members from changing privileged fields such as role.
revoke update on public.profiles from authenticated;
grant update (display_name, preferred_language) on public.profiles to authenticated;
