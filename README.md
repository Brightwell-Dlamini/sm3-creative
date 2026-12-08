# SM3 Creative

Official website for **SM3 Creative** — the creative entity transforming ideas into digital supremacy.

Built with React, TypeScript, Vite, Tailwind CSS v4, Motion, and Supabase.

## Production readiness

| Area | Status |
|------|--------|
| Branding (SM3 Creative only) | Ready |
| Supabase backend + seed | Ready (configure env) |
| Admin CRUD + uploads | Ready at `/admin` |
| SEO (meta, OG, Twitter, JSON-LD) | Ready |
| Per-route titles & descriptions | Ready |
| `robots.txt` + `sitemap.xml` | Ready |
| SPA rewrites + security headers | Ready (`vercel.json`) |
| Fallbacks if Supabase offline | Ready |

**Before go-live checklist**

1. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the host environment (Vercel → Settings → Environment Variables).
2. Confirm schema + seed ran in Supabase; create an Auth user for `/admin`.
3. Replace picsum placeholder images via Admin → Media (or seed real URLs).
4. Add a real `public/og-image.png` (1200×630) for social shares.
5. Point the custom domain `sm3-creative.com` at Vercel and verify HTTPS.
6. Submit `https://sm3-creative.com/sitemap.xml` in Google Search Console.

## Quick start

```bash
npm install
cp .env.example .env   # fill in Supabase keys
npm run dev
```

## Supabase setup

1. Create a Supabase project.
2. SQL Editor → run `supabase/schema.sql`, then `supabase/seed.sql`.
3. Authentication → create an email/password user for Admin.
4. Copy Project URL and anon key into `.env`.

## Admin (`/admin`)

| Section | Capabilities |
|---------|--------------|
| Contact & Settings | Phone, email, location, WhatsApp, socials, logo, philosophy |
| Media / Images | Replace every site image via upload |
| Projects | Full CRUD, publish, sort, image upload |
| Services | Edit service card copy |
| Clients | Add / rename / delete |

## SEO

- Canonical URLs and unique title/description per route
- Open Graph + Twitter cards
- JSON-LD Organization, LocalBusiness, WebSite
- `robots.txt` (blocks `/admin`), `sitemap.xml`
- Local geo meta for Eswatini / Manzini

## Deploy (Vercel)

```bash
npx vercel --prod
```

`vercel.json` already provides SPA fallback rewrites and security headers.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server (port 3000) |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Type-check |

## License

Private — SM3 Creative.
