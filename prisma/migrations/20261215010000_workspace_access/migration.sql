CREATE SCHEMA interior_ops;
REVOKE ALL ON SCHEMA interior_ops FROM PUBLIC, anon, authenticated;
CREATE TABLE interior_ops.owners(email text PRIMARY KEY);
CREATE TABLE interior_ops.workspaces(
 owner_id text PRIMARY KEY REFERENCES public."User"(id) ON DELETE CASCADE,
 business text NOT NULL, phone text NOT NULL,
 plan text NOT NULL CHECK(plan IN ('starter','pro','studio')),
 requested text CHECK(requested IN ('starter','pro','studio')),
 status text NOT NULL CHECK(status IN ('trial','active','suspended','legacy')),
 valid_until timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE interior_ops.invites(
 digest text PRIMARY KEY, owner_id text NOT NULL REFERENCES public."User"(id) ON DELETE CASCADE,
 project_id text NOT NULL REFERENCES public."Project"(id) ON DELETE CASCADE,
 email text NOT NULL, role text NOT NULL CHECK(role IN ('USER','LABOR')),
 expires_at timestamptz NOT NULL DEFAULT now()+interval '7 days',
 UNIQUE(project_id,email)
);
CREATE TABLE interior_ops.history(
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, actor text NOT NULL, owner_id text NOT NULL,
 action text NOT NULL, details text NOT NULL, created_at timestamptz DEFAULT now()
);
REVOKE ALL ON ALL TABLES IN SCHEMA interior_ops FROM PUBLIC, anon, authenticated;
INSERT INTO interior_ops.workspaces(owner_id,business,phone,plan,status)
 SELECT id,coalesce(name,email),'','pro','legacy' FROM public."User" WHERE role='CONTRACTOR';
CREATE FUNCTION interior_ops.check_site_limit() RETURNS trigger LANGUAGE plpgsql SET search_path='' AS $$
DECLARE w interior_ops.workspaces%rowtype;
BEGIN
 IF NEW.status <> 'ACTIVE' OR NEW."contractorId" IS NULL THEN RETURN NEW; END IF;
 IF TG_OP='UPDATE' AND OLD.status='ACTIVE' AND OLD."contractorId"=NEW."contractorId" THEN RETURN NEW; END IF;
 SELECT * INTO w FROM interior_ops.workspaces WHERE owner_id=NEW."contractorId" FOR UPDATE;
 IF NOT FOUND OR w.status='legacy' THEN RETURN NEW; END IF;
 IF w.status='suspended' OR w.valid_until<=now() OR
 (SELECT count(*) FROM public."Project" WHERE "contractorId"=w.owner_id AND status='ACTIVE' AND id<>NEW.id)
 >= (CASE w.plan WHEN 'starter' THEN 3 WHEN 'pro' THEN 10 ELSE 50 END)
 THEN RAISE EXCEPTION 'ACTIVE_PROJECT_LIMIT'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER check_interior_site_limit BEFORE INSERT OR UPDATE OF status,"contractorId" ON public."Project" FOR EACH ROW EXECUTE FUNCTION interior_ops.check_site_limit();
