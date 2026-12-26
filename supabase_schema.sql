-- Run this once in your Supabase SQL Editor to enable multi-device Google Sign-In Cloud Sync
create table if not exists public.speakquest_user_backups (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  payload text not null,
  updated_at timestamptz not null default now()
);

alter table public.speakquest_user_backups enable row level security;

drop policy if exists "Users read own SpeakQuest backup" on public.speakquest_user_backups;
create policy "Users read own SpeakQuest backup"
  on public.speakquest_user_backups
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users upsert own SpeakQuest backup" on public.speakquest_user_backups;
create policy "Users upsert own SpeakQuest backup"
  on public.speakquest_user_backups
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users update own SpeakQuest backup" on public.speakquest_user_backups;
create policy "Users update own SpeakQuest backup"
  on public.speakquest_user_backups
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
