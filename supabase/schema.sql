-- AUTO FOLIO Production Database Schema
-- Tailored for 백종현 (Jong Hyeon Back)

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  eng_name TEXT,
  headline TEXT,
  major TEXT,
  education TEXT,
  experience_years INT DEFAULT 0,
  skills JSONB DEFAULT '{}'::jsonb,
  target_roles TEXT[] DEFAULT '{}',
  interest_categories TEXT[] DEFAULT '{}',
  email TEXT NOT NULL,
  sns JSONB DEFAULT '{}'::jsonb,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  category_label TEXT NOT NULL,
  period TEXT,
  role TEXT,
  tools TEXT[] DEFAULT '{}',
  thumbnail TEXT NOT NULL,
  gallery_images TEXT[] DEFAULT '{}',
  video_url TEXT,
  summary TEXT NOT NULL,
  process JSONB DEFAULT '{}'::jsonb,
  metrics TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.opportunities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  host TEXT NOT NULL,
  category TEXT NOT NULL,
  category_label TEXT NOT NULL,
  thumbnail TEXT,
  deadline TEXT,
  source_url TEXT NOT NULL,
  summary TEXT NOT NULL,
  match_score INT NOT NULL,
  ai_reason TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  discovered_at DATE DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS public.bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  UNIQUE(user_id, opportunity_id)
);

CREATE TABLE IF NOT EXISTS public.email_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  sent_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  subject TEXT NOT NULL,
  recipient TEXT NOT NULL,
  status TEXT DEFAULT 'sent',
  item_count INT DEFAULT 0,
  preview_summary TEXT
);

CREATE TABLE IF NOT EXISTS public.site_config (
  id TEXT PRIMARY KEY DEFAULT 'current_config',
  version INT DEFAULT 1,
  theme JSONB NOT NULL,
  sections JSONB NOT NULL,
  menus JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_by TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS public.site_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  version INT NOT NULL,
  config_snapshot JSONB NOT NULL,
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  created_by TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action TEXT NOT NULL,
  actor TEXT NOT NULL,
  details TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);
