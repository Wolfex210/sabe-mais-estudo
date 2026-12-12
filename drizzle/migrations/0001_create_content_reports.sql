CREATE TABLE public.content_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  subject_slug text NOT NULL,
  content_id text NOT NULL,
  category text NOT NULL,
  message text NOT NULL,
  page_path text NOT NULL,
  status text NOT NULL DEFAULT 'open',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.content_reports TO authenticated;
GRANT ALL ON public.content_reports TO service_role;
ALTER TABLE public.content_reports ENABLE ROW LEVEL SECURITY;
CREATE INDEX content_reports_user_created_idx ON public.content_reports (user_id, created_at DESC);
CREATE POLICY "Users can read own content reports" ON public.content_reports FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Users can create own content reports" ON public.content_reports FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));