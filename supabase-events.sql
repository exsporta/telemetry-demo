create table if not exists public.events (
  id bigint generated always as identity primary key,
  project_id text not null,
  keydown_count integer not null default 0 check (keydown_count >= 0),
  paste_count integer not null default 0 check (paste_count >= 0),
  focus_count integer not null default 0 check (focus_count >= 0),
  created_at timestamptz not null default now()
);

create index if not exists events_project_id_created_at_idx
  on public.events (project_id, created_at desc);

-- Demo-only: allow inserts/selects via anon key without auth.
alter table public.events disable row level security;
