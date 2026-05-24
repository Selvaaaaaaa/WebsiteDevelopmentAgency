-- =============================================
-- PixelForge Studio — Supabase Database Schema
-- =============================================
-- Run this script in your Supabase SQL Editor
-- to create all required tables and policies.
-- =============================================

-- 1. Projects Portfolio
CREATE TABLE projects (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  description text,
  category text CHECK (category IN ('Web App', 'E-Commerce', 'Landing Page', 'Dashboard')),
  thumbnail_url text,
  live_url text,
  tags text[],
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- 2. Client Testimonials
CREATE TABLE testimonials (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  client_name text NOT NULL,
  company text,
  photo_url text,
  review text NOT NULL,
  rating int CHECK (rating BETWEEN 1 AND 5),
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- 3. Team Members
CREATE TABLE team (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  role text NOT NULL,
  photo_url text,
  linkedin_url text,
  display_order int DEFAULT 0
);

-- 4. Contact Form Submissions
CREATE TABLE contact_submissions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  service text,
  budget text,
  message text NOT NULL,
  status text DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'converted', 'closed')),
  created_at timestamptz DEFAULT now()
);

-- 5. Newsletter Subscribers
CREATE TABLE newsletter_subscribers (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  email text UNIQUE NOT NULL,
  subscribed_at timestamptz DEFAULT now(),
  is_active boolean DEFAULT true
);

-- =============================================
-- Indexes
-- =============================================

CREATE INDEX idx_projects_category ON projects(category);
CREATE INDEX idx_projects_featured ON projects(featured);
CREATE INDEX idx_testimonials_active ON testimonials(is_active);
CREATE INDEX idx_team_order ON team(display_order);
CREATE INDEX idx_contact_status ON contact_submissions(status);
CREATE INDEX idx_contact_created ON contact_submissions(created_at DESC);

-- =============================================
-- Row Level Security (RLS)
-- =============================================

-- Enable RLS on all tables
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE team ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Projects: public read
CREATE POLICY "Allow public read on projects"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (true);

-- Testimonials: public read (active only)
CREATE POLICY "Allow public read on active testimonials"
  ON testimonials FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- Team: public read
CREATE POLICY "Allow public read on team"
  ON team FOR SELECT
  TO anon, authenticated
  USING (true);

-- Contact submissions: anonymous insert, authenticated read
CREATE POLICY "Allow anonymous insert on contact_submissions"
  ON contact_submissions FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow authenticated read on contact_submissions"
  ON contact_submissions FOR SELECT
  TO authenticated
  USING (true);

-- Newsletter subscribers: anonymous insert, authenticated read
CREATE POLICY "Allow anonymous insert on newsletter_subscribers"
  ON newsletter_subscribers FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow authenticated read on newsletter_subscribers"
  ON newsletter_subscribers FOR SELECT
  TO authenticated
  USING (true);
