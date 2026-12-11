-- ============================================================================
-- Section 02 - Authentication & Role-Based Access Control (RBAC)
--
-- Creates the `profiles` table linked to `auth.users`, a sign-up trigger that
-- provisions profiles automatically, role helper functions, updated_at
-- maintenance, and Row-Level Security policies enforcing the Brightloop role
-- model (admin / staff / customer).
-- ============================================================================

-- ---------------------------------------------------------------------------
-- 1. Profiles table
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  email       text not null unique,
  full_name   text,
  role        text not null default 'customer'
                check (role in ('admin', 'staff', 'customer')),
  avatar_url  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.profiles is
  'Application profile and role for each Supabase Auth user.';

-- ---------------------------------------------------------------------------
-- 2. updated_at maintenance
-- ---------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row
  execute function public.handle_updated_at();

-- ---------------------------------------------------------------------------
-- 3. Role helper functions
--
-- SECURITY DEFINER so policies and triggers can read the current role without
-- recursing into the RLS policies on the same table.
-- ---------------------------------------------------------------------------
create or replace function public.get_current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.is_staff_or_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'staff')
  );
$$;

revoke execute on function public.get_current_user_role() from public;
revoke execute on function public.is_admin() from public;
revoke execute on function public.is_staff_or_admin() from public;
grant execute on function public.get_current_user_role(),
  public.is_admin(),
  public.is_staff_or_admin()
  to authenticated;

-- ---------------------------------------------------------------------------
-- 4. Provision a profile for every new Auth user
--
-- The role is read from `raw_app_meta_data`, which only trusted server code
-- (the service-role client / SQL) can set - e.g. when an admin creates a staff
-- account. It is deliberately NOT read from `raw_user_meta_data`, because user
-- metadata is writable by the signing-up user and must never grant privilege.
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  desired_role text;
begin
  desired_role := new.raw_app_meta_data ->> 'role';

  if desired_role is null or desired_role not in ('admin', 'staff', 'customer') then
    desired_role := 'customer';
  end if;

  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    new.raw_user_meta_data ->> 'full_name',
    desired_role
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- 5. Prevent non-admins from changing roles
--
-- RLS cannot compare OLD/NEW values, so a trigger enforces that only admins can
-- change a profile role. auth.uid() is null in trusted contexts (SQL editor,
-- service role); those are already gated by RLS or direct database access.
-- ---------------------------------------------------------------------------
create or replace function public.enforce_role_change_permission()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role then
    if auth.uid() is not null and not public.is_admin() then
      raise exception 'Only admins can change user roles.'
        using errcode = '42501';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_enforce_role_change on public.profiles;
create trigger profiles_enforce_role_change
  before update on public.profiles
  for each row
  execute function public.enforce_role_change_permission();

-- ---------------------------------------------------------------------------
-- 6. Backfill profiles for any users that already exist
-- ---------------------------------------------------------------------------
insert into public.profiles (id, email, full_name, role)
select
  u.id,
  u.email,
  u.raw_user_meta_data ->> 'full_name',
  case
    when u.raw_app_meta_data ->> 'role' in ('admin', 'staff', 'customer')
      then u.raw_app_meta_data ->> 'role'
    else 'customer'
  end
from auth.users u
left join public.profiles p on p.id = u.id
where p.id is null and u.email is not null;

-- ---------------------------------------------------------------------------
-- 7. Row-Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;

revoke all on public.profiles from anon;
grant select, update on public.profiles to authenticated;

-- Users can read their own profile.
drop policy if exists "Profiles are viewable by their owner" on public.profiles;
create policy "Profiles are viewable by their owner"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

-- Admins and staff can read every profile.
drop policy if exists "Admins and staff can view all profiles" on public.profiles;
create policy "Admins and staff can view all profiles"
  on public.profiles
  for select
  to authenticated
  using (public.is_staff_or_admin());

-- Users can update their own profile (role changes are blocked by the trigger).
drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Admins can update any profile (e.g. change roles).
drop policy if exists "Admins can update all profiles" on public.profiles;
create policy "Admins can update all profiles"
  on public.profiles
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- ---------------------------------------------------------------------------
-- 8. Bootstrap the first admin
--
-- New accounts default to the 'customer' role. After signing up, promote the
-- first owner once (run in the Supabase SQL editor as a trusted context):
--
--   update public.profiles
--   set role = 'admin'
--   where email = 'you@example.com';
-- ---------------------------------------------------------------------------
