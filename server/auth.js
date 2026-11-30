import express from 'express';
import crypto from 'crypto';
import { scrypt, timingSafeEqual } from 'crypto';
import { z } from 'zod';
import { connectMongo } from './db.js';
import Business from './models/Business.js';
import User from './models/User.js';
import Session from './models/Session.js';

const router = express.Router();

// Rate limit map
const loginAttempts = new Map();

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(`${salt}:${derivedKey.toString('hex')}`);
    });
  });
}

function verifyPassword(password, hash) {
  const [salt, key] = hash.split(':');
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(timingSafeEqual(Buffer.from(derivedKey), Buffer.from(key, 'hex')));
    });
  });
}

// Middleware
export function attachUser(req, res, next) {
  const cookie = req.cookies?.shopdesk_session;
  if (!cookie) {
    // Public paths
    const publicPaths = ['/api/health', '/api/ready', '/api/auth/login', '/api/auth/signup'];
    if (publicPaths.includes(req.path)) return next();
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  Session.findOne({ token: cookie, expiresAt: { $gt: new Date() } })
    .populate('userId')
    .then(session => {
      if (!session) return res.status(401).json({ error: 'Unauthorized' });
      req.user = session.userId;
      req.businessId = session.businessId;
      next();
    })
    .catch(err => res.status(500).json({ error: 'Internal error' }));
}

export function requireAuth(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  next();
}

export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  next();
}

// Routes
router.post('/signup', async (req, res) => {
  const schema = z.object({
    businessName: z.string(),
    name: z.string(),
    email: z.string().email(),
    password: z.string().min(6)
  });
  
  let data;
  try { data = schema.parse(req.body); }
  catch (e) { return res.status(400).json({ error: 'Invalid payload' }); }
  
  try {
    await connectMongo();
    const existing = await User.findOne({ email: data.email });
    if (existing) return res.status(409).json({ error: 'Email exists' });
    
    const business = new Business({
      name: data.businessName,
      owner_name: data.name,
      email: data.email
    });
    
    const hash = await hashPassword(data.password);
    const user = new User({
      businessId: business._id,
      name: data.name,
      email: data.email,
      password_hash: hash,
      role: 'admin'
    });
    
    // Atomic creation
    await business.save();
    await user.save();
    
    // Auto sign-in
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    const session = new Session({ token, businessId: business._id, userId: user._id, expiresAt });
    await session.save();
    
    res.cookie('shopdesk_session', token, {
      httpOnly: true,
      secure: req.secure || req.headers['x-forwarded-proto'] === 'https',
      sameSite: 'Lax',
      maxAge: 30 * 24 * 60 * 60 * 1000
    });
    
    res.status(201).json({ user: user.toJSON() });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

router.post('/login', async (req, res) => {
  const schema = z.object({ email: z.string().email(), password: z.string() });
  let data;
  try { data = schema.parse(req.body); }
  catch (e) { return res.status(400).json({ error: 'Invalid payload' }); }
  
  const ip = req.ip || 'unknown';
  const attempt = loginAttempts.get(ip) || { count: 0, reset: Date.now() + 5 * 60 * 1000 };
  if (attempt.count >= 15 && Date.now() < attempt.reset) {
    return res.status(429).json({ error: 'Rate limited' });
  }
  
  try {
    await connectMongo();
    const user = await User.findOne({ email: data.email }).select('+password_hash');
    if (!user) {
      attempt.count++;
      loginAttempts.set(ip, attempt);
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const match = await verifyPassword(data.password, user.password_hash);
    if (!match) {
      attempt.count++;
      loginAttempts.set(ip, attempt);
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    loginAttempts.delete(ip);
    
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    const session = new Session({ token, businessId: user.businessId, userId: user._id, expiresAt });
    await session.save();
    
    res.cookie('shopdesk_session', token, {
      httpOnly: true,
      secure: req.secure || req.headers['x-forwarded-proto'] === 'https',
      sameSite: 'Lax',
      maxAge: 30 * 24 * 60 * 60 * 1000
    });
    
    res.json({ user: user.toJSON() });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

router.post('/logout', (req, res) => {
  const cookie = req.cookies?.shopdesk_session;
  if (cookie) {
    Session.deleteOne({ token: cookie }).catch(() => {});
  }
  res.clearCookie('shopdesk_session');
  res.json({ ok: true });
});

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user.toJSON() });
});

router.put('/profile', requireAuth, async (req, res) => {
  const schema = z.object({ name: z.string().optional() });
  let data;
  try { data = schema.parse(req.body); }
  catch (e) { return res.status(400).json({ error: 'Invalid payload' }); }
  
  try {
    await connectMongo();
    const user = await User.findById(req.user._id);
    if (data.name) user.name = data.name;
    await user.save();
    res.json({ user: user.toJSON() });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

router.post('/change-password', requireAuth, async (req, res) => {
  const schema = z.object({ current: z.string(), new: z.string().min(6) });
  let data;
  try { data = schema.parse(req.body); }
  catch (e) { return res.status(400).json({ error: 'Invalid payload' }); }
  
  try {
    await connectMongo();
    const user = await User.findById(req.user._id).select('+password_hash');
    const match = await verifyPassword(data.current, user.password_hash);
    if (!match) return res.status(401).json({ error: 'Current password incorrect' });
    
    const hash = await hashPassword(data.new);
    user.password_hash = hash;
    await user.save();
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Database error' });
  }
});

export default router;
