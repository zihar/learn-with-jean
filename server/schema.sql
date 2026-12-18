-- Learn With Sora API schema. Applied on every start; every statement must stay idempotent.
-- Grown-ups' accounts and payments. A child's progress is stored only once a signed-in grown-up has it
-- synced (table progress); without an account it stays on the device.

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

-- One child's progress per account, synced from the app (index.html, syncProgress): profile (first name,
-- avatar), stars, coins, stickers, unlocked levels, records, robot projects, the 60-day practice log and
-- the streak. Devices merge on their side; rev makes a write that started from an older copy fail (409).
create table if not exists progress (
  parent_id  bigint primary key references parents(id) on delete cascade,
  data       jsonb not null,
  rev        integer not null,
  updated_at timestamptz not null default now()
);
