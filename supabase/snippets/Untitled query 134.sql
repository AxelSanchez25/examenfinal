-- 1. Crear tabla de pedidos
create table pedidos (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  stripe_session_id text unique not null,
  estado text default 'pendiente',
  importe integer not null,
  created_at timestamptz default now()
);

-- 2. Habilitar seguridad (RLS)
alter table pedidos enable row level security;

-- 3. Crear política para que el usuario solo vea SUS pedidos
create policy "Usuarios ven sus propios pedidos" on pedidos
  for select using (auth.uid() = user_id);