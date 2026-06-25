/* create extension if not exists pgcrypto;

create table pedidos (
  id uuid primary key default gen_random_uuid(),

  user_id uuid references auth.users(id) on delete cascade,

  stripe_session_id text unique not null,

  estado text default 'pendiente',

  importe integer not null,

  created_at timestamptz default now()
);

alter table pedidos enable row level security;

create policy "Usuarios ven sus pedidos"
on pedidos
for select
using (auth.uid() = user_id);
 */

/*  ALTER TABLE pedidos ALTER COLUMN user_id DROP NOT NULL;
INSERT INTO pedidos (stripe_session_id, importe)
VALUES ('test_session_id_123', 9900); */