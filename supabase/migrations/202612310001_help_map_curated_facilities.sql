-- E-Kizere Help Map: move from a live third-party GIS dependency to curated Supabase records.
-- Public map reads only facilities that have been verified and published by E-Kizere admins.

alter table public.support_locations
  add column if not exists province text,
  add column if not exists sector text,
  add column if not exists cell text,
  add column if not exists facility_type text not null default 'Health facility',
  add column if not exists ownership text,
  add column if not exists services text[] not null default '{}',
  add column if not exists description_rw text not null default '',
  add column if not exists description_en text not null default '',
  add column if not exists description_fr text not null default '',
  add column if not exists source_name text,
  add column if not exists source_url text,
  add column if not exists source_verified_at timestamptz,
  add column if not exists facility_code text;

create index if not exists support_locations_district_idx
  on public.support_locations (district, facility_type)
  where is_verified = true and is_published = true;

create unique index if not exists support_locations_facility_code_uidx
  on public.support_locations (facility_code)
  where facility_code is not null;

comment on table public.support_locations is
  'E-Kizere curated Help Map facilities. Public records must be verified and published; source and verification date should be retained.';
comment on column public.support_locations.source_verified_at is
  'Date when E-Kizere last checked the facility details against the named source.';
comment on column public.support_locations.services is
  'Only services explicitly confirmed by the facility or an authoritative source.';
