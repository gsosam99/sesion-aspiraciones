-- ================================================================
-- SESIÓN ASPIRACIONES — Schema Supabase
-- Ejecutar en: Supabase Dashboard → SQL Editor → New Query
-- ================================================================

create table if not exists public.votes (
  id          uuid    default gen_random_uuid() primary key,
  voter_id    text    not null,
  d1          integer not null check (d1 >= 1 and d1 <= 9),
  d2          integer not null check (d2 >= 1 and d2 <= 9),
  d3          integer not null check (d3 >= 1 and d3 <= 9),
  d4          integer not null check (d4 >= 1 and d4 <= 9),
  d5          integer not null check (d5 >= 1 and d5 <= 9),
  d6          integer not null check (d6 >= 1 and d6 <= 9),
  d7          integer not null check (d7 >= 1 and d7 <= 9),
  d8          integer not null check (d8 >= 1 and d8 <= 9),
  created_at  timestamptz default now()
);

-- Habilitar Row Level Security
alter table public.votes enable row level security;

-- Permitir lectura pública (para el dashboard admin)
create policy "lectura_publica" on public.votes
  for select using (true);

-- Permitir inserción pública (participantes sin login)
create policy "insercion_publica" on public.votes
  for insert with check (true);

-- Habilitar Realtime para actualizaciones en tiempo real
alter publication supabase_realtime add table public.votes;
