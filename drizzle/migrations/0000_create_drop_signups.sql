CREATE TABLE public.drop_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  source text NOT NULL DEFAULT 'site',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT drop_signups_email_format CHECK (char_length(email) BETWEEN 5 AND 254 AND email = lower(email) AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  CONSTRAINT drop_signups_source_len CHECK (char_length(source) <= 40)
);
CREATE UNIQUE INDEX drop_signups_email_key ON public.drop_signups (email);
CREATE INDEX drop_signups_created_at_idx ON public.drop_signups (created_at DESC);

GRANT INSERT ON public.drop_signups TO anon, authenticated;
GRANT ALL ON public.drop_signups TO service_role;

ALTER TABLE public.drop_signups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can join the early access list"
  ON public.drop_signups FOR INSERT TO anon, authenticated
  WITH CHECK (char_length(email) BETWEEN 5 AND 254 AND email = lower(email));