-- Vibe Corporate Template: 問い合わせを保存する最小構成
-- Supabase Dashboard > SQL Editor で、このファイル全体を一度だけ実行します。

create extension if not exists pgcrypto;

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 254),
  message text not null check (char_length(message) between 1 and 3000),
  created_at timestamptz not null default now()
);

alter table public.contacts enable row level security;

revoke all on table public.contacts from anon, authenticated;
grant usage on schema public to anon, authenticated;
grant insert on table public.contacts to anon, authenticated;

drop policy if exists "問い合わせを追加できる" on public.contacts;
create policy "問い合わせを追加できる"
on public.contacts
for insert
to anon, authenticated
with check (true);

-- select / update / delete の権限は与えません。
-- 受け取った内容はSupabase DashboardのTable Editorで管理者だけが確認します。
