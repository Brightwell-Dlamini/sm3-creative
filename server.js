/**
 * Production server for Hostinger (and similar Node hosts).
 * Serves the Vite build from ./dist and falls back to index.html for SPA routes.
 *
 * Hostinger panel settings:
 *   Entry file / Application root: server.js
 *   Build command: npm run build
 *   Start command: npm start
 *   Node version: 20 (or 18+)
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

// Security / cache headers (lightweight)
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Hashed assets — long cache
app.use(
  '/assets',
  express.static(path.join(dist, 'assets'), {
    maxAge: '1y',
    immutable: true,
  })
);

// Everything else in dist (favicon, robots, sitemap, etc.)
app.use(
  express.static(dist, {
    maxAge: '1h',
    index: false,
  })
);

// SPA fallback — never send index.html for real files that 404'd above
app.get('*', (req, res) => {
  res.sendFile(path.join(dist, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`[SM3] listening on http://0.0.0.0:${port}`);
});
