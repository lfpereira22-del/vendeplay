-- Progresso de cada usuário por trilha (white-label: uma linha por app/nicho)
-- Já aplicada no projeto "vendeplay" (sa-east-1).
create table public.user_progress (
  user_id    uuid not null references auth.users (id) on delete cascade,
  track_id   text not null check (char_length(track_id) between 1 and 64),
  data       jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 200000),
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  primary key (user_id, track_id)
);

comment on table public.user_progress is 'VendePlay: progresso do usuário (XP, ofensiva, vidas, lições, fila de erros) no mesmo formato do localStorage.';

alter table public.user_progress enable row level security;

create policy "dono lê o próprio progresso"
  on public.user_progress for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "dono cria o próprio progresso"
  on public.user_progress for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "dono atualiza o próprio progresso"
  on public.user_progress for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "dono apaga o próprio progresso"
  on public.user_progress for delete to authenticated
  using ((select auth.uid()) = user_id);

revoke all on public.user_progress from anon;
grant select, insert, update, delete on public.user_progress to authenticated;
