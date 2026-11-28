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
