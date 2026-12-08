# SM3 Creative

Official website for **SM3 Creative** — the creative entity transforming ideas into digital supremacy.

Built with React, TypeScript, Vite, Tailwind CSS v4, Motion, and Supabase.

## Features

- Fully responsive marketing site with dark mode
- Dynamic content powered by Supabase (projects, images, contact details, services, clients)
- Admin panel at `/admin` with full CRUD + file uploads
- Graceful fallbacks: the site continues to render with seeded content even if Supabase is offline

## Quick Start

```bash
npm install
cp .env.example .env   # fill in Supabase keys
npm run dev
```

## Supabase Setup

1. Create a new Supabase project.
2. In the SQL Editor, run in order:
   - `supabase/schema.sql` (tables, RLS, storage bucket)
   - `supabase/seed.sql` (current site content)
3. Create an Auth user (Email/Password) in Authentication → Users. This account will sign in to `/admin`.
4. Copy Project URL and anon key into `.env` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

## Admin Panel (`/admin`)

After signing in you can:

| Section | Capabilities |
|---------|--------------|
| **Contact & Settings** | Phone, email, location, WhatsApp, social links, logo, philosophy text |
| **Media / Images** | Replace every site image (hero, about, case studies, logo) via upload |
| **Projects** | Create, edit, delete, publish/unpublish, reorder, upload main image |
| **Services** | Edit service card copy |
| **Clients** | Add / rename / delete client names |

All file uploads go to the Supabase Storage `media` bucket (public).

## Branding

The company name is **SM3 Creative** / **SM3 - The Creative Entity** throughout the codebase. There are no remaining references to any other agency name.

## Project Structure

```
src/
  components/     # UI sections (Hero, About, CaseStudies, Contact, …)
  pages/          # Route pages + AdminPage
  lib/            # Supabase client + content helpers
  types/          # TypeScript interfaces + fallback data
  constants/      # Legacy static assets (still used as fallbacks)
supabase/
  schema.sql      # Database schema, RLS, storage
  seed.sql        # Seeds current website content
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 3000) |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Type-check |

## License

Private — SM3 Creative.
