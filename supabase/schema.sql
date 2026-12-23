-- Run in Supabase SQL Editor. Review before production.
create extension if not exists pgcrypto;

create type public.profile_role as enum ('viewer','creator','advertiser','admin');
create type public.video_status as enum ('processing','published','rejected','removed');
create type public.campaign_status as enum ('draft','submitted','approved','active','paused','completed','rejected');
create type public.payout_status as enum ('pending','approved','paid','rejected');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null default '',
  role public.profile_role not null default 'viewer',
  bio text not null default '',
  created_at timestamptz not null default now()
);
create table public.videos (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles(id),
  title text not null,
  description text not null default '',
  stream_uid text,
  playback_url text,
  thumbnail_url text,
  status public.video_status not null default 'processing',
  views bigint not null default 0,
  created_at timestamptz not null default now()
);
create table public.campaigns (
  id uuid primary key default gen_random_uuid(),
  advertiser_id uuid not null references public.profiles(id),
  brand_name text not null,
  title text not null,
  destination_url text,
  stream_uid text,
  budget_paise bigint not null check (budget_paise >= 0),
  status public.campaign_status not null default 'draft',
  created_at timestamptz not null default now()
);
create table public.ad_events (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id),
  video_id uuid references public.videos(id),
  viewer_id uuid references public.profiles(id),
  event_type text not null check (event_type in ('impression','click','completed')),
  created_at timestamptz not null default now()
);
create table public.creator_earnings (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles(id),
  video_id uuid references public.videos(id),
  campaign_id uuid references public.campaigns(id),
  gross_amount_paise bigint not null default 0,
  creator_share_paise bigint not null default 0,
  status public.payout_status not null default 'pending',
  created_at timestamptz not null default now()
);
create table public.payout_requests (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid not null references public.profiles(id),
  amount_paise bigint not null check (amount_paise > 0),
  status public.payout_status not null default 'pending',
  provider_reference text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.videos enable row level security;
alter table public.campaigns enable row level security;
alter table public.ad_events enable row level security;
alter table public.creator_earnings enable row level security;
alter table public.payout_requests enable row level security;

create policy "profiles readable" on public.profiles for select using (true);
create policy "profile owner inserts" on public.profiles for insert with check (auth.uid() = id);
create policy "profile owner updates" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "published videos readable" on public.videos for select using (status = 'published' or creator_id = auth.uid());
create policy "creator inserts own videos" on public.videos for insert with check (creator_id = auth.uid());
create policy "creator updates own videos" on public.videos for update using (creator_id = auth.uid()) with check (creator_id = auth.uid());

create policy "advertiser reads own campaigns" on public.campaigns for select using (advertiser_id = auth.uid() or status in ('approved','active'));
create policy "advertiser inserts own campaigns" on public.campaigns for insert with check (advertiser_id = auth.uid());
create policy "advertiser updates own draft campaigns" on public.campaigns for update using (advertiser_id = auth.uid() and status in ('draft','submitted')) with check (advertiser_id = auth.uid());

create policy "users see own ad events" on public.ad_events for select using (viewer_id = auth.uid());
create policy "users see own earnings" on public.creator_earnings for select using (creator_id = auth.uid());
create policy "creators request own payout" on public.payout_requests for insert with check (creator_id = auth.uid());
create policy "creators see own payout requests" on public.payout_requests for select using (creator_id = auth.uid());

-- IMPORTANT:
-- Do not allow clients to write earnings, approve campaigns, change roles,
-- mark payments paid, or record trusted ad impressions. Do those in verified
-- server-side functions/webhooks using the service-role key, never in browser code.
