-- =====================================================================
-- MIYAR Full CMS Schema & RLS Policies for Supabase
-- Run this script once in Supabase Dashboard -> SQL Editor.
-- Safe & idempotent: does NOT delete or break existing site_items data.
-- =====================================================================

-- Enable pgcrypto for gen_random_uuid() if not already enabled
create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- 1. Existing table safeguard: site_items
-- ---------------------------------------------------------------------
create table if not exists public.site_items (
  id uuid primary key default gen_random_uuid(),
  section text not null,
  title text not null,
  description text,
  image_url text,
  image_path text,
  sort_order int default 0,
  created_at timestamptz default now()
);

alter table public.site_items enable row level security;

drop policy if exists "Public can read site_items" on public.site_items;
create policy "Public can read site_items"
  on public.site_items for select
  using (true);

drop policy if exists "Authenticated can manage site_items" on public.site_items;
create policy "Authenticated can manage site_items"
  on public.site_items for all
  to authenticated
  using (true)
  with check (true);

-- ---------------------------------------------------------------------
-- 2. Global Site Settings (single row id = 'main')
-- ---------------------------------------------------------------------
create table if not exists public.site_settings (
  id text primary key default 'main',
  brand_name_ar text not null default 'معيار',
  brand_name_en text not null default 'miyar',
  brand_sub_ar text not null default 'للحلول الهندسية والبرمجية',
  brand_sub_en text not null default 'Engineering & Software Solutions',
  logo_url text default '/icon-192.png',
  logo_path text,
  hero_image_url text default '/paper.webp',
  hero_image_path text,
  og_image_url text default '/og-image.jpg',
  og_image_path text,
  seo_title_ar text default 'معيار | للحلول الهندسية والبرمجية المتكاملة - miyar',
  seo_title_en text default 'miyar | Integrated Engineering & Software Solutions',
  seo_description_ar text default 'مؤسسة معيار (miyar) - خبراء في تقديم الحلول الهندسية والبرمجية المتكاملة: تصميم أنظمة المباني (MEP)، دراسة وتوريد خطوط الإنتاج، تصنيع قطع الغيار، وتصميم وتطوير مواقع الويب.',
  seo_description_en text default 'miyar delivers integrated engineering and software solutions across MEP building systems, production lines, custom parts, and web development.',
  seo_keywords text default 'معيار, miyar, حلول هندسية, تصميم مواقع الويب, أنظمة MEP, خطوط إنتاج, استشارات ميكانيكية',
  default_language text default 'ar' check (default_language in ('ar', 'en')),
  footer_copyright_ar text default 'مؤسسة معيار للحلول الهندسية والبرمجية. جميع الحقوق محفوظة.',
  footer_copyright_en text default 'miyar Institution for Engineering & Software Solutions. All rights reserved.',
  updated_at timestamptz default now()
);

alter table public.site_settings enable row level security;

drop policy if exists "Public can read site_settings" on public.site_settings;
create policy "Public can read site_settings"
  on public.site_settings for select
  using (true);

drop policy if exists "Authenticated can manage site_settings" on public.site_settings;
create policy "Authenticated can manage site_settings"
  on public.site_settings for all
  to authenticated
  using (true)
  with check (true);

-- ---------------------------------------------------------------------
-- 3. Bilingual Site Contents (key/value independent AR & EN)
-- ---------------------------------------------------------------------
create table if not exists public.site_contents (
  key text primary key,
  page_group text not null default 'general',
  label_ar text not null default '',
  value_ar text not null default '',
  value_en text not null default '',
  updated_at timestamptz default now()
);

alter table public.site_contents enable row level security;

drop policy if exists "Public can read site_contents" on public.site_contents;
create policy "Public can read site_contents"
  on public.site_contents for select
  using (true);

drop policy if exists "Authenticated can manage site_contents" on public.site_contents;
create policy "Authenticated can manage site_contents"
  on public.site_contents for all
  to authenticated
  using (true)
  with check (true);

-- ---------------------------------------------------------------------
-- 4. Contact Info (WhatsApp, Email, Phones, Address, Social Links)
-- ---------------------------------------------------------------------
create table if not exists public.contact_info (
  id uuid primary key default gen_random_uuid(),
  type text not null default 'other' check (type in ('whatsapp', 'email', 'phone', 'address', 'hours', 'social', 'other')),
  label_ar text not null,
  label_en text not null default '',
  value text not null,
  url text,
  is_visible boolean not null default true,
  sort_order int not null default 0,
  updated_at timestamptz default now()
);

alter table public.contact_info enable row level security;

drop policy if exists "Public can read visible contact_info" on public.contact_info;
create policy "Public can read visible contact_info"
  on public.contact_info for select
  using (is_visible = true or auth.role() = 'authenticated');

drop policy if exists "Authenticated can manage contact_info" on public.contact_info;
create policy "Authenticated can manage contact_info"
  on public.contact_info for all
  to authenticated
  using (true)
  with check (true);

-- ---------------------------------------------------------------------
-- 5. Services
-- ---------------------------------------------------------------------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  title_ar text not null,
  title_en text not null default '',
  description_ar text not null default '',
  description_en text not null default '',
  icon_key text not null default 'mep',
  href text not null default '/#contact',
  image_url text,
  image_path text,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  updated_at timestamptz default now()
);

alter table public.services enable row level security;

drop policy if exists "Public can read visible services" on public.services;
create policy "Public can read visible services"
  on public.services for select
  using (is_visible = true or auth.role() = 'authenticated');

drop policy if exists "Authenticated can manage services" on public.services;
create policy "Authenticated can manage services"
  on public.services for all
  to authenticated
  using (true)
  with check (true);

-- ---------------------------------------------------------------------
-- 6. Projects & Achievements
-- ---------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  category_key text not null default 'mep',
  category_label_ar text not null default '',
  category_label_en text not null default '',
  metric_badge_ar text not null default '',
  metric_badge_en text not null default '',
  title_ar text not null,
  title_en text not null default '',
  description_ar text not null default '',
  description_en text not null default '',
  tags text[] not null default '{}',
  service_value text not null default 'استشارة هندسية',
  image_url text,
  image_path text,
  gallery_urls jsonb not null default '[]'::jsonb,
  sort_order int not null default 0,
  is_visible boolean not null default true,
  updated_at timestamptz default now()
);

alter table public.projects enable row level security;

drop policy if exists "Public can read visible projects" on public.projects;
create policy "Public can read visible projects"
  on public.projects for select
  using (is_visible = true or auth.role() = 'authenticated');

drop policy if exists "Authenticated can manage projects" on public.projects;
create policy "Authenticated can manage projects"
  on public.projects for all
  to authenticated
  using (true)
  with check (true);

-- ---------------------------------------------------------------------
-- 7. Engineering Tools
-- ---------------------------------------------------------------------
create table if not exists public.engineering_tools (
  id uuid primary key default gen_random_uuid(),
  tool_key text not null,
  title_ar text not null,
  title_en text not null default '',
  description_ar text not null default '',
  description_en text not null default '',
  input_label_ar text not null default '',
  input_label_en text not null default '',
  placeholder_ar text not null default '',
  placeholder_en text not null default '',
  button_label_ar text not null default '',
  button_label_en text not null default '',
  result_label_ar text not null default '',
  result_label_en text not null default '',
  unit_label_ar text not null default '',
  unit_label_en text not null default '',
  formula_divisor numeric not null default 12,
  formula_mode text not null default 'divide_round' check (formula_mode in ('divide_round', 'divide_ceil', 'custom_link')),
  custom_url text,
  is_visible boolean not null default true,
  sort_order int not null default 0,
  updated_at timestamptz default now()
);

alter table public.engineering_tools enable row level security;

drop policy if exists "Public can read visible engineering_tools" on public.engineering_tools;
create policy "Public can read visible engineering_tools"
  on public.engineering_tools for select
  using (is_visible = true or auth.role() = 'authenticated');

drop policy if exists "Authenticated can manage engineering_tools" on public.engineering_tools;
create policy "Authenticated can manage engineering_tools"
  on public.engineering_tools for all
  to authenticated
  using (true)
  with check (true);

-- ---------------------------------------------------------------------
-- 8. Comments & Testimonials (Moderated)
-- ---------------------------------------------------------------------
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_role text default '',
  content text not null,
  rating int not null default 5 check (rating between 1 and 5),
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.comments enable row level security;

drop policy if exists "Public can read approved comments" on public.comments;
create policy "Public can read approved comments"
  on public.comments for select
  using (is_approved = true or auth.role() = 'authenticated');

drop policy if exists "Public can submit pending comments" on public.comments;
create policy "Public can submit pending comments"
  on public.comments for insert
  with check (is_approved = false);

drop policy if exists "Authenticated can manage comments" on public.comments;
create policy "Authenticated can manage comments"
  on public.comments for all
  to authenticated
  using (true)
  with check (true);

-- ---------------------------------------------------------------------
-- 9. Site Visits Analytics
-- ---------------------------------------------------------------------
create table if not exists public.site_visits (
  id uuid primary key default gen_random_uuid(),
  page_path text not null default '/',
  visitor_id text not null,
  visited_at timestamptz not null default now()
);

create index if not exists idx_site_visits_visited_at on public.site_visits (visited_at desc);

alter table public.site_visits enable row level security;

drop policy if exists "Public can insert site_visits" on public.site_visits;
create policy "Public can insert site_visits"
  on public.site_visits for insert
  with check (true);

drop policy if exists "Authenticated can read site_visits" on public.site_visits;
create policy "Authenticated can read site_visits"
  on public.site_visits for select
  to authenticated
  using (true);

drop policy if exists "Authenticated can delete site_visits" on public.site_visits;
create policy "Authenticated can delete site_visits"
  on public.site_visits for delete
  to authenticated
  using (true);

-- ---------------------------------------------------------------------
-- 10. Admin Activity Logs
-- ---------------------------------------------------------------------
create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  admin_email text not null,
  action text not null,
  section text not null,
  summary text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_activity_logs_created_at on public.activity_logs (created_at desc);

alter table public.activity_logs enable row level security;

drop policy if exists "Authenticated can manage activity_logs" on public.activity_logs;
create policy "Authenticated can manage activity_logs"
  on public.activity_logs for all
  to authenticated
  using (true)
  with check (true);

-- ---------------------------------------------------------------------
-- 11. Storage Policies safeguard for site-images bucket
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read site-images" on storage.objects;
create policy "Public read site-images"
  on storage.objects for select
  using (bucket_id = 'site-images');

drop policy if exists "Authenticated insert site-images" on storage.objects;
create policy "Authenticated insert site-images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'site-images');

drop policy if exists "Authenticated update site-images" on storage.objects;
create policy "Authenticated update site-images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'site-images');

drop policy if exists "Authenticated delete site-images" on storage.objects;
create policy "Authenticated delete site-images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'site-images');
