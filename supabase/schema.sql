-- Supabase Postgres Schema with Row Level Security (RLS)
-- Merrion Square Aesthetics & Private Medicine Clinic [DEMO] (Republic of Ireland)
-- Compliant with EU GDPR Art. 6, Art. 9, Art. 28 & Irish Data Protection Act 2018

CREATE TABLE IF NOT EXISTS public.clinic_consultation_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_id TEXT NOT NULL UNIQUE,
  idempotency_key TEXT UNIQUE,
  routing_queue TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'standard',
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  consultation_type TEXT NOT NULL,
  preferred_window TEXT NOT NULL DEFAULT 'morning',
  patient_status TEXT NOT NULL DEFAULT 'new-patient',
  insurance_note TEXT,
  general_notes TEXT,
  gdpr_consent BOOLEAN NOT NULL DEFAULT FALSE,
  reminder_opt_in BOOLEAN NOT NULL DEFAULT FALSE,
  marketing_opt_in BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable strict Row Level Security: zero public/anon read or write access
ALTER TABLE public.clinic_consultation_requests ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.clinic_consultation_requests FROM anon, authenticated;

CREATE POLICY "service_role_insert_only"
  ON public.clinic_consultation_requests
  FOR INSERT
  TO service_role
  WITH CHECK (TRUE);

CREATE POLICY "service_role_select"
  ON public.clinic_consultation_requests
  FOR SELECT
  TO service_role
  USING (TRUE);
