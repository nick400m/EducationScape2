-- ============================================================
--  Magic Teacher — Supabase Schema
--  Run this in the Supabase SQL Editor for project teacher-vip-97:
--  https://supabase.com/dashboard/project/teacher-vip-97/sql
-- ============================================================

-- Users table (stores email/password auth credentials)
create table if not exists public.users (
  id           uuid primary key default gen_random_uuid(),
  email        text not null unique,
  password_hash text not null,
  created_at   timestamptz not null default now()
);

-- Only the service_role key can read/write users (no public access)
alter table public.users enable row level security;

-- Guestbook table
create table if not exists public.guestbook (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  message    text not null,
  created_at timestamptz not null default now()
);

-- Anyone can read guestbook entries
alter table public.guestbook enable row level security;

create policy "Public read guestbook"
  on public.guestbook for select
  using (true);

-- Only the service_role key can insert (we validate server-side)
-- No public insert policy needed — all writes go through our API route
