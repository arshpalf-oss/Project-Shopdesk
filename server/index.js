import express from 'express';
import { connectMongo } from './db.js';
import { attachUser, requireAuth, requireAdmin } from './auth.js';
import authRouter from './auth.js';
import { Business, User, Session, Category, Product, Invoice, InvoiceItem, Payment, Customer, Supplier, Purchase, PurchaseItem, Expense, StockMovement, Counter } from './db.js';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);

// Security headers (same as vercel.json)
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), geolocation=(), microphone=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  next();
});

app.use(express.json({ limit: '25mb' }));

// Health & Ready
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'shopdesk', ts: new Date().toISOString() });
});

app.get('/api/ready', async (req, res) => {
  try {
    await connectMongo();
    const db = mongoose.connection.db;
    const admin = db.admin();
    await admin.ping();
    res.json({ ok: true, db: 'up' });
  } catch (err) {
    res.status(503).json({ ok: false, db: 'down', hint: 'Check MONGODB_URI, Atlas Network Access (0.0.0.0/0) and the database user/password.' });
  }
});

// Auth routes
app.use('/api/auth', authRouter);

// Placeholder for other API routes (will be expanded)
app.get('/api/dashboard', requireAuth, (req, res) => {
  res.json({ message: 'Dashboard data (unverified aggregation)' });
});

// Vercel serverless entry point handler
export async function handler(req, res) {
  try {
    await connectMongo();
    // Route the request to the Express app
    app(req, res, () => {
      res.status(404).json({ error: 'Not found' });
    });
  } catch (err) {
    res.status(503).json({ error: 'Database unreachable — check MONGODB_URI and that your Atlas cluster allows Vercel.' });
  }
}

// Local verification entry
if (import.meta.url === `file://${process.argv[1]}`) {
  const port = process.env.PORT || 8787;
  app.use(express.static('dist', { index: 'index.html' }));
  
  // SPA fallback
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api')) return res.status(404).json({ error: 'Not found' });
    res.sendFile('index.html', { root: process.cwd() });
  });
  
  app.listen(port, '0.0.0.0', () => {
    console.log(`Shopdesk server listening on port ${port}`);
  });
}

export default app;
