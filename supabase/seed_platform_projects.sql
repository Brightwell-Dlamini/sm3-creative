-- SM3 Creative — additional shipped platform projects
-- Safe to re-run: skips titles that already exist.
-- Run in Supabase → SQL Editor after the original seed.

INSERT INTO public.projects (
  title, tag, description, detailed_info, client, project_date, services, main_image_url, sort_order, is_published
)
SELECT * FROM (VALUES
(
  'Sisonkhe'::text,
  'Transport Platform'::text,
  'Multi-role commercial transport rank management for Eswatini — vehicle registries, compliance, dispatch and payments.'::text,
  'Sisonkhe In Transit is a multi-role commercial transport rank management platform built for Eswatini. It coordinates vehicle registries, driver compliance (permit, COF, PDP), rank queue dispatch, operator virtual cards, rank-fee and renewal payments (MoMo / eMlangeni), offline-first sync, and a regional/national command centre. Role surfaces include Marshal, Driver, Operator, Inspector, Admin, Super-admin and public kiosks, with Ed25519-signed QR verification, siSwati localisation and Supabase-backed authority.'::text,
  'Transport Sector / Kingdom of Eswatini'::text,
  '2026'::text,
  ARRAY['Product Design', 'Full-Stack Development', 'Supabase', 'Ops Systems']::text[],
  'https://picsum.photos/seed/sisonkhe-transport/800/600'::text,
  5,
  true
),
(
  'UmhlabaWami'::text,
  'Proptech Platform'::text,
  'Commercial property management and vacant-space marketplace for shopping centres across Eswatini.'::text,
  'Umhlaba Wami (“My Land”) is a commercial property operations platform for shopping centres and commercial properties in Eswatini. The system covers centres, units, tenants, maintenance tickets and SLAs, finance, vendors and organisation administration — so teams can manage better, respond faster and know more. Built with React, Vite, Tailwind and Supabase (Auth, Postgres, RLS, Edge Functions), with organisation isolation and commercial engine extensions for real-world property ops.'::text,
  'Commercial Property Operators'::text,
  '2026'::text,
  ARRAY['Product Strategy', 'Web Application', 'Supabase', 'Proptech']::text[],
  'https://picsum.photos/seed/umhlabawami-property/800/600'::text,
  6,
  true
),
(
  'BIKA Platform'::text,
  'Public Safety'::text,
  'Nationwide incident and public safety reporting for the Kingdom of Eswatini — see something, say something.'::text,
  'BIKA is Eswatini’s nationwide incident and public safety reporting platform. Citizens report incidents (web + PWA), attach photos, track cases by BIKA ID and rate resolved cases. Officers work queues with atomic acknowledge, on-duty status, notes and SLA. Admins run the command centre, users, hotlines and analytics. Production stack: Next.js 15, React 19, Supabase, Tailwind, Vercel — with RBAC, RLS-backed APIs, rate limiting, SLA monitor cron and structured ops logging. Live at bika.eca-sz.org.'::text,
  'Kingdom of Eswatini / ECA'::text,
  '2026'::text,
  ARRAY['National Platform', 'PWA', 'Supabase', 'Security & RBAC']::text[],
  'https://picsum.photos/seed/bika-incident/800/600'::text,
  7,
  true
),
(
  'ECA Website'::text,
  'Institutional Web + CMS'::text,
  'Modern redesign of eca-sz.org with a full Supabase CMS for the Eswatini Commercial Amadoda secretariat.'::text,
  'A complete redesign of the Eswatini Commercial Amadoda public website (eca-sz.org) with a Supabase-backed CMS so the secretariat can manage news, events, gallery, memberships, surveys and site imagery without developer involvement. Next.js App Router, Tailwind v4, dark mode, membership applications, contact inbox and multi-step forms — plus admin for content, site images and regional secretariats. Design language: minimal, refined, gold brand accents.'::text,
  'Eswatini Commercial Amadoda'::text,
  '2026'::text,
  ARRAY['Website Design', 'CMS', 'Next.js', 'Supabase']::text[],
  'https://picsum.photos/seed/eca-sz-website/800/600'::text,
  8,
  true
),
(
  'SM3 Flow'::text,
  'Internal Product'::text,
  'Internal project and task management for SM3 teams — Kanban, AI planning and real-time collaboration.'::text,
  'SM3 Flow (Project Manager) is the internal project and task management system for SM3 Creative teams. It delivers workspace RBAC (Admin / Manager / Member), multi-view boards (Kanban, list, calendar), real-time collaboration, attachments, activity history and Gemini-powered operational intelligence (executive briefs, focus plans, task breakdown). Stack: React, Vite, Express, PostgreSQL/Supabase, PWA. Live at sm3-flow.vercel.app.'::text,
  'SM3 Creative'::text,
  '2026'::text,
  ARRAY['Product Design', 'Internal Tools', 'AI Integration', 'Full-Stack']::text[],
  'https://picsum.photos/seed/sm3-flow-pm/800/600'::text,
  9,
  true
)
) AS v(title, tag, description, detailed_info, client, project_date, services, main_image_url, sort_order, is_published)
WHERE NOT EXISTS (
  SELECT 1 FROM public.projects p WHERE p.title = v.title
);
