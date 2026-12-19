CREATE TABLE interior_ops.project_programmes (
 project_id text PRIMARY KEY REFERENCES public."Project"(id) ON DELETE CASCADE,
 start_day date NOT NULL DEFAULT ((now() AT TIME ZONE 'Asia/Kolkata')::date),
 revision integer NOT NULL DEFAULT 1, plan jsonb NOT NULL DEFAULT '{}'::jsonb,
 updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE interior_ops.project_programmes ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON interior_ops.project_programmes FROM public, anon, authenticated;
CREATE TABLE interior_ops.catalogue_sources (
 brand text PRIMARY KEY, links jsonb NOT NULL DEFAULT '[]'::jsonb,
 checked_at timestamptz, success_at timestamptz
);
ALTER TABLE interior_ops.catalogue_sources ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON interior_ops.catalogue_sources FROM public,anon,authenticated;