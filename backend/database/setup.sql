-- Mind3.ai: full database setup for a NEW Supabase project.
-- Run once: Supabase Dashboard > SQL Editor > New query > paste all of this > Run. Safe to run again.
-- (Same result as running migrations/0000 + 0001 in order.)

-- 1. Contact form submissions (leads)
CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  service text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  -- Admin portal fields
  status text NOT NULL DEFAULT 'new',
  notes text,
  updated_at timestamptz
);

ALTER TABLE public.contact_submissions DROP CONSTRAINT IF EXISTS contact_submissions_status_check;
ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_submissions_status_check
  CHECK (status IN ('new', 'contacted', 'in_progress', 'won', 'lost'));

CREATE INDEX IF NOT EXISTS contact_submissions_created_at_idx ON public.contact_submissions (created_at DESC);

-- 2. Security: the public website may only ADD a submission; reading/changing needs the service_role key
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.contact_submissions TO anon;
GRANT ALL ON public.contact_submissions TO service_role;

DROP POLICY IF EXISTS "Anyone can submit" ON public.contact_submissions;
CREATE POLICY "Anyone can submit" ON public.contact_submissions FOR INSERT TO anon
WITH CHECK (
  char_length(name) BETWEEN 1 AND 100
  AND char_length(email) BETWEEN 3 AND 255
  AND char_length(message) BETWEEN 1 AND 2000
  AND (service IS NULL OR char_length(service) <= 60)
  AND status = 'new'
  AND notes IS NULL
);

-- 3. Make the API see the new table right away
NOTIFY pgrst, 'reload schema';

-- 4. Admin portal password (bcrypt hash in the database)
-- Then set the password once with:   select public.admin_set_password('your-password');

create extension if not exists pgcrypto with schema extensions;

-- One row only (id = 1). Row-level security with no policies: the public website key can't read it.
create table if not exists public.admin_settings (
  id int primary key default 1 check (id = 1),
  password_hash text not null,
  updated_at timestamptz not null default now()
);
alter table public.admin_settings enable row level security;
revoke all on public.admin_settings from anon, authenticated;

-- Returns a "password version" if the password is right, otherwise null.
-- The version changes whenever the password changes, which signs out old admin sessions.
create or replace function public.admin_verify_password(p_password text)
returns text
language sql
security definer
set search_path = public, extensions
as $$
  select (extract(epoch from updated_at) * 1000)::bigint::text
  from public.admin_settings
  where id = 1 and password_hash = crypt(p_password, password_hash);
$$;

-- Current password version (used to check that an admin session is still valid).
create or replace function public.admin_password_version()
returns text
language sql
security definer
set search_path = public, extensions
as $$
  select (extract(epoch from updated_at) * 1000)::bigint::text from public.admin_settings where id = 1;
$$;

-- Sets or changes the password (min 8 characters). Returns the new version.
create or replace function public.admin_set_password(p_new text)
returns text
language plpgsql
security definer
set search_path = public, extensions
as $$
declare v text;
begin
  if p_new is null or char_length(p_new) < 8 then
    raise exception 'Password must be at least 8 characters';
  end if;
  insert into public.admin_settings (id, password_hash, updated_at)
  values (1, crypt(p_new, gen_salt('bf', 10)), now())
  on conflict (id) do update set password_hash = excluded.password_hash, updated_at = now();
  select (extract(epoch from updated_at) * 1000)::bigint::text into v from public.admin_settings where id = 1;
  return v;
end;
$$;

-- Only the server (service_role key) may call these.
revoke all on function public.admin_verify_password(text) from public, anon, authenticated;
revoke all on function public.admin_password_version() from public, anon, authenticated;
revoke all on function public.admin_set_password(text) from public, anon, authenticated;
grant execute on function public.admin_verify_password(text) to service_role;
grant execute on function public.admin_password_version() to service_role;
grant execute on function public.admin_set_password(text) to service_role;

notify pgrst, 'reload schema';
