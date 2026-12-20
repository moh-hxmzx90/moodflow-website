-- MoodFlow Pre-Launch Waitlist & Contact Schema
-- Safe to run once and safe to re-run in the Supabase SQL Editor.
-- Creates the `waitlist` and `contact_messages` tables and enables Row Level Security
-- with NO public policies so the anon key can read or write nothing.
-- All inserts go through server-side Next.js Route Handlers using SUPABASE_SERVICE_ROLE_KEY.

create extension if not exists pgcrypto;

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  email_normalized text generated always as (lower(trim(email))) stored,
  source text default 'website',
  user_agent text,
  created_at timestamptz default now(),
  constraint waitlist_email_length_format check (
    char_length(trim(email)) between 3 and 254
    and lower(trim(email)) ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  )
);

create unique index if not exists waitlist_email_normalized_uidx
  on public.waitlist (email_normalized);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 100),
  email text not null check (
    char_length(trim(email)) between 3 and 254
    and lower(trim(email)) ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  ),
  message text not null check (char_length(trim(message)) between 1 and 4000),
  created_at timestamptz default now()
);

alter table public.waitlist enable row level security;
alter table public.contact_messages enable row level security;

-- Ensure no public anon policies exist
drop policy if exists "Allow public waitlist signups" on public.waitlist;
drop policy if exists "Allow public contact submissions" on public.contact_messages;
