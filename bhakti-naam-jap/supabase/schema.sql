-- Bhakti Naam Jap: Supabase schema (run in SQL editor). Phase 2 wires the client to this.
create extension if not exists "pgcrypto";
create table public.profiles (id uuid primary key references auth.users on delete cascade, display_name text check (char_length(display_name)<=80),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.preferences (user_id uuid primary key references auth.users on delete cascade, lang text not null default 'hi' check (lang in ('hi','en')),
  theme text not null default 'day' check (theme in ('day','night')), mantra_id text not null default 'radha', timezone text not null default 'Asia/Kolkata',
  daily_target int not null default 108 check (daily_target between 1 and 1000000), updated_at timestamptz not null default now());
create table public.chant_sessions (id uuid primary key, user_id uuid not null references auth.users on delete cascade default auth.uid(),
  started_at timestamptz not null, ended_at timestamptz, created_at timestamptz not null default now());
-- Client-generated UUID = idempotent sync (upsert on conflict do nothing).
create table public.chant_events (id uuid primary key, user_id uuid not null references auth.users on delete cascade default auth.uid(),
  session_id uuid references public.chant_sessions(id) on delete cascade, mantra_id text not null, ts timestamptz not null, created_at timestamptz not null default now());
create index chant_events_user_ts on public.chant_events (user_id, ts desc);
create table public.target_history (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade default auth.uid(),
  day date not null, target int not null check (target>0), updated_at timestamptz not null default now(), unique (user_id, day));
create table public.game_sessions (id uuid primary key, user_id uuid not null references auth.users on delete cascade default auth.uid(),
  game text not null check (game in ('bubble_pop','snake')), mantra_id text not null, score int not null check (score>=0), mantras int not null check (mantras>=0),
  played_at timestamptz not null, created_at timestamptz not null default now());
-- Games are stored apart from chant_events: they never affect chanting totals.
-- Daily/lifetime totals are derived, so they are always recoverable:
create view public.daily_totals with (security_invoker=true) as
  select e.user_id, (e.ts at time zone p.timezone)::date as day, count(*) as chants
  from public.chant_events e join public.preferences p using (user_id) group by 1,2;
do $$ declare t text; begin
 foreach t in array array['profiles','preferences','chant_sessions','chant_events','target_history','game_sessions'] loop
  execute format('alter table public.%I enable row level security', t);
 end loop; end $$;
create policy own_profile on public.profiles for all using (id=auth.uid()) with check (id=auth.uid());
create policy own_prefs on public.preferences for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy own_sessions on public.chant_sessions for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy own_events on public.chant_events for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy own_targets on public.target_history for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy own_games on public.game_sessions for all using (user_id=auth.uid()) with check (user_id=auth.uid());
