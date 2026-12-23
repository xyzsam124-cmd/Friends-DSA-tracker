-- Run ONLY in a NEW Supabase project for Friends DSA Tracker.
create extension if not exists pgcrypto;
create table if not exists public.profiles(id uuid primary key references auth.users(id) on delete cascade,username text not null check(char_length(trim(username)) between 2 and 24),created_at timestamptz not null default now());
create unique index if not exists profiles_username_lower_uidx on public.profiles(lower(username));
create or replace function public.create_profile_for_new_user() returns trigger language plpgsql security definer set search_path=public as $$
declare requested_name text;
begin
 requested_name:=coalesce(nullif(trim(new.raw_user_meta_data->>'username'),''),split_part(new.email,'@',1));
 insert into public.profiles(id,username) values(new.id,requested_name) on conflict(id) do nothing;
 return new;
end; $$;
drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile after insert on auth.users for each row execute procedure public.create_profile_for_new_user();

create table if not exists public.study_logs(id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users(id) on delete cascade,person text not null,study_date date not null,slots text[] not null default '{}',topic text not null,notes text not null default '',created_at timestamptz not null default now(),updated_at timestamptz not null default now(),constraint friends_slots_nonempty check(cardinality(slots)>=1),constraint friends_slots_valid check(slots <@ array['M1','M2','M3','E1','E2','E3','E4','C1','C2']::text[]));
create index if not exists friends_study_logs_date_idx on public.study_logs(study_date desc);
alter table public.study_logs enable row level security;
drop policy if exists "Members can view all study logs" on public.study_logs;
create policy "Members can view all study logs" on public.study_logs for select to authenticated using(true);
drop policy if exists "Members insert own logs" on public.study_logs;
create policy "Members insert own logs" on public.study_logs for insert to authenticated with check(auth.uid()=user_id and person=(select username from public.profiles where id=auth.uid()));
drop policy if exists "Members update own logs" on public.study_logs;
create policy "Members update own logs" on public.study_logs for update to authenticated using(auth.uid()=user_id) with check(auth.uid()=user_id and person=(select username from public.profiles where id=auth.uid()));
drop policy if exists "Members delete own logs" on public.study_logs;
create policy "Members delete own logs" on public.study_logs for delete to authenticated using(auth.uid()=user_id);

alter table public.profiles enable row level security;
drop policy if exists "Authenticated members view profiles" on public.profiles;
create policy "Authenticated members view profiles" on public.profiles for select to authenticated using(true);
drop policy if exists "Members update own profile" on public.profiles;
create policy "Members update own profile" on public.profiles for update to authenticated using(auth.uid()=id) with check(auth.uid()=id);

create table if not exists public.messages(id uuid primary key default gen_random_uuid(),sender_id uuid not null references auth.users(id) on delete cascade,recipient_id uuid not null references auth.users(id) on delete cascade,body text not null check(length(trim(body))>0),message_type text not null default 'text' check(message_type in ('text','code')),code_language text,created_at timestamptz not null default now(),read_at timestamptz,constraint friends_message_participants check(sender_id<>recipient_id));
create index if not exists friends_messages_conversation_idx on public.messages(sender_id,recipient_id,created_at);
alter table public.messages enable row level security;
drop policy if exists "Members read their own messages" on public.messages;
create policy "Members read their own messages" on public.messages for select to authenticated using(auth.uid()=sender_id or auth.uid()=recipient_id);
drop policy if exists "Members send as themselves" on public.messages;
create policy "Members send as themselves" on public.messages for insert to authenticated with check(auth.uid()=sender_id and sender_id<>recipient_id);
drop policy if exists "Recipients mark messages read" on public.messages;
create policy "Recipients mark messages read" on public.messages for update to authenticated using(auth.uid()=recipient_id) with check(auth.uid()=recipient_id);
grant usage on schema public to authenticated;
grant select,insert,update,delete on public.study_logs to authenticated;
grant select on public.profiles to authenticated;
grant select,insert on public.messages to authenticated;
grant update(read_at) on public.messages to authenticated;
alter table public.study_logs replica identity full;
alter table public.profiles replica identity full;
alter table public.messages replica identity full;
do $$ begin alter publication supabase_realtime add table public.study_logs; exception when duplicate_object then null; end $$;
do $$ begin alter publication supabase_realtime add table public.profiles; exception when duplicate_object then null; end $$;
do $$ begin alter publication supabase_realtime add table public.messages; exception when duplicate_object then null; end $$;
