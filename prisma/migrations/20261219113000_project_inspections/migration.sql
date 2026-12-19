CREATE TABLE IF NOT EXISTS interior_ops.project_inspections (
 project_id text PRIMARY KEY REFERENCES public."Project"(id) ON DELETE CASCADE,
 draft jsonb NOT NULL,
 version integer NOT NULL DEFAULT 1 CHECK (version > 0),
 updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE interior_ops.project_inspections ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE interior_ops.project_inspections FROM PUBLIC, anon, authenticated;
