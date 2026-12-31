-- E-Kizere Professional Support: verified specialists, availability and real call bookings.
-- Daily rooms and call sessions are created server-side only; no recording is enabled by E-Kizere.

create table if not exists public.support_specialists (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 100),
  professional_title text not null check (char_length(professional_title) between 2 and 140),
  bio text not null default '' check (char_length(bio) <= 1200),
  languages text[] not null default array['rw']::text[],
  credentials text not null default '',
  verification_status text not null default 'pending'
    check (verification_status in ('pending','verified','rejected','suspended')),
  is_active boolean not null default false,
  verified_by uuid references public.profiles(id) on delete set null,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.specialist_availability (
  id uuid primary key default gen_random_uuid(),
  specialist_id uuid not null references public.support_specialists(id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'available'
    check (status in ('available','booked','unavailable')),
  created_at timestamptz not null default now(),
  check (ends_at > starts_at),
  unique (specialist_id, starts_at)
);

create table if not exists public.support_bookings (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.profiles(id) on delete cascade,
  specialist_id uuid not null references public.support_specialists(id) on delete restrict,
  availability_id uuid not null references public.specialist_availability(id) on delete restrict,
  scheduled_start timestamptz not null,
  scheduled_end timestamptz not null,
  call_type text not null check (call_type in ('voice','video')),
  status text not null default 'pending'
    check (status in ('pending','accepted','declined','cancelled','completed','no_show')),
  consent_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (scheduled_end > scheduled_start)
);

create unique index if not exists support_bookings_one_active_per_slot
  on public.support_bookings (availability_id)
  where status in ('pending','accepted');
create index if not exists support_bookings_member_idx
  on public.support_bookings (member_id, scheduled_start desc);
create index if not exists support_bookings_specialist_idx
  on public.support_bookings (specialist_id, scheduled_start desc);
create index if not exists specialist_availability_public_idx
  on public.specialist_availability (specialist_id, starts_at)
  where status = 'available';

create table if not exists public.call_sessions (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null unique references public.support_bookings(id) on delete cascade,
  daily_room_name text not null unique,
  daily_room_url text not null,
  status text not null default 'ready' check (status in ('ready','active','ended')),
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  ended_at timestamptz
);

alter table public.support_specialists enable row level security;
alter table public.specialist_availability enable row level security;
alter table public.support_bookings enable row level security;
alter table public.call_sessions enable row level security;

drop policy if exists support_specialists_public_verified on public.support_specialists;
create policy support_specialists_public_verified
  on public.support_specialists for select to anon, authenticated
  using (verification_status = 'verified' and is_active = true);

drop policy if exists specialist_availability_public_read on public.specialist_availability;
create policy specialist_availability_public_read
  on public.specialist_availability for select to anon, authenticated
  using (
    status = 'available'
    and starts_at > now()
    and exists (
      select 1 from public.support_specialists s
      where s.id = specialist_id
        and s.verification_status = 'verified'
        and s.is_active = true
    )
  );

drop policy if exists specialist_availability_owner_manage on public.specialist_availability;
create policy specialist_availability_owner_manage
  on public.specialist_availability for all to authenticated
  using (
    exists (
      select 1 from public.support_specialists s
      where s.id = specialist_id and s.profile_id = auth.uid()
        and s.verification_status = 'verified' and s.is_active = true
    )
  )
  with check (
    exists (
      select 1 from public.support_specialists s
      where s.id = specialist_id and s.profile_id = auth.uid()
        and s.verification_status = 'verified' and s.is_active = true
    )
  );

drop policy if exists support_bookings_participant_read on public.support_bookings;
create policy support_bookings_participant_read
  on public.support_bookings for select to authenticated
  using (
    member_id = auth.uid()
    or exists (
      select 1 from public.support_specialists s
      where s.id = specialist_id and s.profile_id = auth.uid()
    )
  );

drop policy if exists call_sessions_participant_read on public.call_sessions;
create policy call_sessions_participant_read
  on public.call_sessions for select to authenticated
  using (
    exists (
      select 1 from public.support_bookings b
      where b.id = booking_id
        and (
          b.member_id = auth.uid()
          or exists (
            select 1 from public.support_specialists s
            where s.id = b.specialist_id and s.profile_id = auth.uid()
          )
        )
    )
  );

revoke all on public.support_specialists, public.specialist_availability,
  public.support_bookings, public.call_sessions from anon, authenticated;

grant select on public.support_specialists to anon, authenticated;
grant select on public.specialist_availability to anon, authenticated;
grant insert, update, delete on public.specialist_availability to authenticated;
grant select on public.support_bookings, public.call_sessions to authenticated;

create or replace function public.create_support_booking(
  p_availability_id uuid,
  p_call_type text,
  p_consent boolean
) returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_member_id uuid := auth.uid();
  v_specialist_id uuid;
  v_start timestamptz;
  v_end timestamptz;
  v_booking_id uuid;
begin
  if v_member_id is null then raise exception 'authentication_required'; end if;
  if p_call_type not in ('voice','video') then raise exception 'invalid_call_type'; end if;
  if p_consent is distinct from true then raise exception 'consent_required'; end if;

  select a.specialist_id, a.starts_at, a.ends_at
    into v_specialist_id, v_start, v_end
  from public.specialist_availability a
  join public.support_specialists s on s.id = a.specialist_id
  where a.id = p_availability_id
    and a.status = 'available'
    and a.starts_at > now()
    and s.verification_status = 'verified'
    and s.is_active = true
  for update of a;

  if v_specialist_id is null then raise exception 'slot_unavailable'; end if;

  update public.specialist_availability
    set status = 'booked'
    where id = p_availability_id and status = 'available';
  if not found then raise exception 'slot_unavailable'; end if;

  insert into public.support_bookings (
    member_id, specialist_id, availability_id, scheduled_start,
    scheduled_end, call_type, status, consent_at
  ) values (
    v_member_id, v_specialist_id, p_availability_id, v_start,
    v_end, p_call_type, 'pending', now()
  ) returning id into v_booking_id;

  return v_booking_id;
end;
$$;

create or replace function public.accept_support_booking(p_booking_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if auth.uid() is null then raise exception 'authentication_required'; end if;
  update public.support_bookings b
    set status = 'accepted', updated_at = now()
  where b.id = p_booking_id
    and b.status = 'pending'
    and exists (
      select 1 from public.support_specialists s
      where s.id = b.specialist_id and s.profile_id = auth.uid()
        and s.verification_status = 'verified' and s.is_active = true
    );
  return found;
end;
$$;

create or replace function public.decline_support_booking(p_booking_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare v_slot_id uuid;
begin
  if auth.uid() is null then raise exception 'authentication_required'; end if;
  update public.support_bookings b
    set status = 'declined', updated_at = now()
  where b.id = p_booking_id
    and b.status = 'pending'
    and exists (
      select 1 from public.support_specialists s
      where s.id = b.specialist_id and s.profile_id = auth.uid()
    )
  returning b.availability_id into v_slot_id;
  if v_slot_id is not null then
    update public.specialist_availability set status = 'available'
      where id = v_slot_id and starts_at > now();
    return true;
  end if;
  return false;
end;
$$;

create or replace function public.cancel_support_booking(p_booking_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare v_slot_id uuid;
begin
  if auth.uid() is null then raise exception 'authentication_required'; end if;
  update public.support_bookings b
    set status = 'cancelled', updated_at = now()
  where b.id = p_booking_id
    and b.status in ('pending','accepted')
    and b.scheduled_start > now()
    and (
      b.member_id = auth.uid()
      or exists (
        select 1 from public.support_specialists s
        where s.id = b.specialist_id and s.profile_id = auth.uid()
      )
    )
  returning b.availability_id into v_slot_id;
  if v_slot_id is not null then
    update public.specialist_availability set status = 'available'
      where id = v_slot_id and starts_at > now();
    update public.call_sessions set status = 'ended', ended_at = now()
      where booking_id = p_booking_id and status <> 'ended';
    return true;
  end if;
  return false;
end;
$$;

grant execute on function public.create_support_booking(uuid, text, boolean) to authenticated;
grant execute on function public.accept_support_booking(uuid) to authenticated;
grant execute on function public.decline_support_booking(uuid) to authenticated;
grant execute on function public.cancel_support_booking(uuid) to authenticated;

comment on table public.support_specialists is
  'Only admins/server may verify and activate specialists; public can read verified active profiles only.';
comment on table public.call_sessions is
  'Daily private call rooms; created and modified by trusted server routes only. Recording must remain disabled.';

-- RPCs are callable only by authenticated members and specialists.
revoke all on function public.create_support_booking(uuid, text, boolean) from public, anon;
revoke all on function public.accept_support_booking(uuid) from public, anon;
revoke all on function public.decline_support_booking(uuid) from public, anon;
revoke all on function public.cancel_support_booking(uuid) from public, anon;
grant execute on function public.create_support_booking(uuid, text, boolean) to authenticated;
grant execute on function public.accept_support_booking(uuid) to authenticated;
grant execute on function public.decline_support_booking(uuid) to authenticated;
grant execute on function public.cancel_support_booking(uuid) to authenticated;
