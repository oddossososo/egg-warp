-- Egg Warp private cloud saves
-- Safe to run more than once.
create table if not exists public.egg_warp_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  save_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.egg_warp_saves enable row level security;
grant select, insert, update on public.egg_warp_saves to authenticated;

drop policy if exists "Users can read their own Egg Warp save" on public.egg_warp_saves;
create policy "Users can read their own Egg Warp save"
  on public.egg_warp_saves for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can create their own Egg Warp save" on public.egg_warp_saves;
create policy "Users can create their own Egg Warp save"
  on public.egg_warp_saves for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own Egg Warp save" on public.egg_warp_saves;
create policy "Users can update their own Egg Warp save"
  on public.egg_warp_saves for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
