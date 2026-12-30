-- Existing attempts have no outcome and must not consume launch allowances.
alter table interior_ops.ai_attempts add column if not exists quota_status text
  check (quota_status in ('pending','complete','failed'));
create index if not exists ai_attempts_monthly_idx on interior_ops.ai_attempts(owner_id,attempted_at)
  where quota_status in ('pending','complete');

-- Existing projects stay available. Only new activations consume a slot.
create or replace function interior_ops.check_site_limit()
returns trigger language plpgsql set search_path to '' as $$
declare w interior_ops.workspaces%rowtype;
begin
 if new.status <> 'ACTIVE' or new."contractorId" is null then return new; end if;
 if tg_op='UPDATE' and old.status='ACTIVE' and old."contractorId"=new."contractorId" then return new; end if;
 select * into w from interior_ops.workspaces where owner_id=new."contractorId" for update;
 if not found then return new; end if;
 if w.status='suspended' or w.valid_until<=now() or
 (select count(*) from public."Project" where "contractorId"=w.owner_id and status='ACTIVE' and id<>new.id)
 >= (case w.plan when 'starter' then 3 when 'pro' then 10 else 50 end)
 then raise exception 'ACTIVE_PROJECT_LIMIT'; end if;
 return new;
end $$;
