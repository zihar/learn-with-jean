-- Learn With Jean API schema. Applied on every start; every statement must stay idempotent.
-- Only grown-ups' data lives here: no child names, stars or progress (those stay on the device).

create table if not exists parents (
  id            bigserial primary key,
  google_sub    text not null unique,
  email         text not null,
  name          text,
  premium_until timestamptz,
  created_at    timestamptz not null default now(),
  last_login_at timestamptz
);

create table if not exists sessions (
  token_hash bytea primary key,           -- sha256 of the cookie value; the raw token is never stored
  parent_id  bigint not null references parents(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists sessions_parent on sessions(parent_id);

-- One row per checkout. Paying for a period extends parents.premium_until; nothing renews by itself.
create table if not exists orders (
  id           uuid primary key,
  parent_id    bigint not null references parents(id) on delete cascade,
  plan         text not null,
  amount       integer not null,           -- rupiah
  days         integer not null,
  status       text not null default 'pending' check (status in ('pending','paid','failed','expired')),
  provider     text not null,
  provider_ref text,
  created_at   timestamptz not null default now(),
  paid_at      timestamptz
);
create index if not exists orders_parent on orders(parent_id, created_at desc);
