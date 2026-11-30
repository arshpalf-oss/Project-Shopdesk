import express from 'express';
import { json } from 'express';
import { ZodError } from 'zod';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);

// Security headers
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), geolocation=(), microphone=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  next();
});

app.use(json({ limit: '25mb' }));

// Health & Ready
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'shopdesk', ts: new Date().toISOString() });
});

// Routes will be mounted in server/app.js
export default app;
