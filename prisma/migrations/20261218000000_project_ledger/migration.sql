create schema if not exists interior_ops;
create table if not exists interior_ops.ledger (
 id uuid primary key, project_id text not null references public."Project"(id) on delete cascade,
 owner_id text not null, day date not null,
 category text not null check(category in ('Materials','Labour','Transport','Subcontract','Other','Client receipt')),
 amount numeric(14,2) not null check(amount > 0), note varchar(240) not null,
 bill text, created_at timestamptz not null default now(), voided_at timestamptz,
 check (bill is null or category <> 'Client receipt')
);
alter table interior_ops.ledger enable row level security;
revoke all on interior_ops.ledger from public, anon, authenticated;
create index if not exists ledger_history on interior_ops.ledger(project_id,owner_id,day desc, created_at desc);
create unique index if not exists ledger_bill on interior_ops.ledger(project_id,bill) where voided_at is null;
