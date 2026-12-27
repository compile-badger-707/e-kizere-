-- E-Kizere HER access control: gender is selected at signup and is private.
-- Existing profiles remain NULL until the member creates a new account or support resolves it.
alter table public.profiles
  add column if not exists gender text
  check (gender in ('female', 'male'));

-- Capture the signup selection in the private profile row.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, gender)
  values (
    new.id,
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''),
      nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
      'New member'
    ),
    case
      when new.raw_user_meta_data ->> 'gender' in ('female', 'male')
        then new.raw_user_meta_data ->> 'gender'
      else null
    end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

-- HER resources are no longer readable anonymously or by male/unknown profiles.
drop policy if exists her_read_published on public.her_resources;
drop policy if exists her_read_female_members on public.her_resources;
create policy her_read_female_members on public.her_resources
  for select to authenticated
  using (
    status = 'published'
    and exists (
      select 1
      from public.profiles p
      where p.id = auth.uid()
        and p.gender = 'female'
    )
  );

revoke select on public.her_resources from anon;
grant select on public.her_resources to authenticated;

-- Gender is intentionally not included in the member profile UPDATE grant.
-- Members cannot change their own gender through the normal client API.
