-- Admin portal: lets you track each lead's status and keep private notes.
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run. Safe to run again.
ALTER TABLE public.contact_submissions
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'new',
  ADD COLUMN IF NOT EXISTS notes text,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz;

ALTER TABLE public.contact_submissions DROP CONSTRAINT IF EXISTS contact_submissions_status_check;
ALTER TABLE public.contact_submissions
  ADD CONSTRAINT contact_submissions_status_check
  CHECK (status IN ('new', 'contacted', 'in_progress', 'won', 'lost'));

-- Visitors submitting the public form can't set status or notes themselves.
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

CREATE INDEX IF NOT EXISTS contact_submissions_created_at_idx ON public.contact_submissions (created_at DESC);
