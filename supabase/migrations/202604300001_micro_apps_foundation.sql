create extension if not exists "pgcrypto";

create table if not exists public.micro_apps (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_es text not null,
  name_en text not null,
  description_es text,
  description_en text,
  icon text not null default 'Sparkles',
  form_schema jsonb not null default '[]'::jsonb,
  autofill_presets jsonb not null default '[]'::jsonb,
  prompt_template text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.app_executions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  app_id uuid not null references public.micro_apps(id) on delete cascade,
  inputs jsonb not null default '{}'::jsonb,
  status text not null default 'pending',
  result jsonb,
  error_message text,
  created_at timestamptz not null default now(),
  completed_at timestamptz,
  constraint app_executions_status_check
    check (status in ('pending', 'processing', 'completed', 'error'))
);

alter table public.micro_apps enable row level security;
alter table public.app_executions enable row level security;

drop policy if exists "Authenticated users can read micro apps" on public.micro_apps;
create policy "Authenticated users can read micro apps"
  on public.micro_apps
  for select
  to authenticated
  using (true);

drop policy if exists "Users can read own executions" on public.app_executions;
create policy "Users can read own executions"
  on public.app_executions
  for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists "Users can insert own executions" on public.app_executions;
create policy "Users can insert own executions"
  on public.app_executions
  for insert
  to authenticated
  with check (user_id = auth.uid());

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'app_executions'
  ) then
    alter publication supabase_realtime add table public.app_executions;
  end if;
end $$;
