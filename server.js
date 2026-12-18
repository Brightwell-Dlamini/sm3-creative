/**
 * Production server for Hostinger (and similar Node hosts).
 * - Serves Vite build from ./dist
 * - Injects Supabase env at /env.js from process.env (runtime)
 * - SPA fallback to index.html
 *
 * Hostinger panel:
 *   Entry file: server.js
 *   Build command: npm run build
 *   Start command: npm start
 *   Env: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY (or SUPABASE_URL / SUPABASE_ANON_KEY)
 */
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dist = path.join(__dirname, 'dist');
const port = Number(process.env.PORT) || 3000;

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error(
    '[SM3] dist/index.html not found. Run "npm run build" before starting the server.'
  );
  process.exit(1);
}

const app = express();

function envPayload() {
  const url =
    process.env.VITE_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    '';
  const key =
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    '';
  return { VITE_SUPABASE_URL: url, VITE_SUPABASE_ANON_KEY: key };
}

// Runtime env for the browser (must load before the app bundle)
app.get('/env.js', (_req, res) => {
  const payload = envPayload();
  res.type('application/javascript');
  res.setHeader('Cache-Control', 'no-store');
  res.send(
    `window.__SM3_ENV__=${JSON.stringify(payload)};`
  );
});

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(
  '/assets',
  express.static(path.join(dist, 'assets'), {
    maxAge: '1y',
    immutable: true,
  })
);

app.use(
  express.static(dist, {
    maxAge: '1h',
    index: false,
  })
);

app.get('*', (req, res) => {
  res.sendFile(path.join(dist, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  const e = envPayload();
  console.log(`[SM3] listening on http://0.0.0.0:${port}`);
  console.log(
    `[SM3] Supabase URL set: ${Boolean(e.VITE_SUPABASE_URL)} | anon key set: ${Boolean(e.VITE_SUPABASE_ANON_KEY)}`
  );
});
