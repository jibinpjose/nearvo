-- Nearvo Database Schema for Supabase (PostgreSQL)
-- Select region: Mumbai (ap-south-1) for best latency in Kerala, India.

-- 1. User Profiles (extends Supabase Auth)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  phone text,
  city text default 'Kochi',
  role text default 'user' check (role in ('user', 'provider', 'admin')),
  created_at timestamp with time zone default now()
);

-- 2. Classifieds & Local Services Listings
create table if not exists public.listings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete set null,
  title text not null,
  slug text unique not null,
  description text,
  category text not null, -- 'used-electronics', 'cars', 'bikes', 'plots', 'home-nurse', 'cook', 'driver', 'plumber', 'tuition'
  city text not null,     -- 'Kochi', 'Kozhikode', 'Thiruvananthapuram', 'Thrissur', 'Malappuram', 'Kannur', 'Kottayam', 'Kollam'
  area text,
  price numeric,
  price_label text,       -- e.g., '₹42,000' or '₹500 / visit'
  phone text,
  images text[] default '{}',
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  is_featured boolean default false,
  created_at timestamp with time zone default now()
);

-- 3. Paid Shop Advertisements
create table if not exists public.shop_ads (
  id uuid default gen_random_uuid() primary key,
  shop_name text not null,
  city text not null,
  tagline text,
  banner_url text,
  target_url text,
  active boolean default true,
  expires_at date not null,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.listings enable row level security;
alter table public.shop_ads enable row level security;

-- Public read policies
create policy "Public can view approved listings"
  on public.listings for select
  using (status = 'approved');

create policy "Public can view active shop ads"
  on public.shop_ads for select
  using (active = true);

-- Allow authenticated users to insert listings
create policy "Users can insert listings"
  on public.listings for insert
  with check (auth.uid() = user_id);
