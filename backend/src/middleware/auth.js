const db = require('../db');
const crypto = require('node:crypto');

// Allowed Origins for CORS and CSRF Protection
const extraOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((s) => s.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const ALLOWED_ORIGINS = new Set([
  'http://localhost:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
  'https://portfolio-harsh.vercel.app',
  ...extraOrigins.filter((entry) => !entry.includes('*')),
]);

const WILDCARD_ORIGIN_PATTERNS = [
  /^https:\/\/portfolio-harsh(-[a-z0-9-]+)?\.vercel\.app$/i,
  ...extraOrigins
    .filter((entry) => entry.includes('*'))
    .map((pattern) => {
      const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
      return new RegExp(`^${escaped}$`, 'i');
    }),
];

function isOriginAllowed(origin) {
  if (!origin) return true;
  const normalized = String(origin).trim().replace(/\/+$/, '');
  if (ALLOWED_ORIGINS.has(normalized)) return true;
  return WILDCARD_ORIGIN_PATTERNS.some((regex) => regex.test(normalized));
}

// Extract client IP address
function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || '127.0.0.1';
}

// Authentication Middleware: Strictly guards administrative endpoints
function requireAuth(req, res, next) {
  // 1. Origin verification for state-changing requests (CSRF mitigation)
  const origin = req.headers.origin || req.headers.referer;
  if (origin && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    try {
      const parsed = new URL(origin);
      const originBase = `${parsed.protocol}//${parsed.host}`;
      if (!isOriginAllowed(originBase)) {
        return res.status(403).json({ error: 'CSRF Protection: Untrusted Origin Rejected' });
      }
    } catch (e) {
      return res.status(403).json({ error: 'CSRF Protection: Malformed Origin' });
    }
  }

  // 2. Token extraction from HttpOnly Cookie or Bearer header
  const token = req.cookies?.mirai_session || req.headers.authorization?.replace(/^Bearer\s+/i, '');

  if (!token) {
    return res.status(401).json({
      error: 'Unauthorized: Administrator authentication required.',
      code: 'AUTH_REQUIRED'
    });
  }

  try {
    const session = db.prepare(`
      SELECT s.id, s.admin_id, s.expires_at, a.username
      FROM sessions s
      JOIN admins a ON s.admin_id = a.id
      WHERE s.id = ? AND s.expires_at > CURRENT_TIMESTAMP
    `).get(token);

    if (!session) {
      // Clear invalid cookie
      res.clearCookie('mirai_session', {
        httpOnly: true,
        sameSite: 'lax',
        path: '/'
      });
      return res.status(401).json({
        error: 'Session expired or invalid. Please sign in again.',
        code: 'SESSION_EXPIRED'
      });
    }

    // Slide expiration window forward (7 days)
    const newExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    db.prepare('UPDATE sessions SET expires_at = ? WHERE id = ?').run(newExpiresAt, token);

    // Attach admin context
    req.admin = {
      id: session.admin_id,
      username: session.username
    };
    req.sessionId = token;

    next();
  } catch (err) {
    console.error('Auth verification error:', err);
    return res.status(500).json({ error: 'Authentication internal failure' });
  }
}

// Rate Limiting Middleware for Login (Brute-force protection)
function rateLimitLogin(req, res, next) {
  const ip = getClientIp(req);
  const now = Date.now();
  const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
  const MAX_ATTEMPTS = 5;
  const LOCKOUT_MS = 15 * 60 * 1000;

  try {
    const record = db.prepare('SELECT * FROM login_attempts WHERE ip = ?').get(ip);

    if (record) {
      if (record.locked_until > now) {
        const remainingMinutes = Math.ceil((record.locked_until - now) / 60000);
        return res.status(429).json({
          error: `Too many failed login attempts. IP temporarily locked. Try again in ${remainingMinutes} minute(s).`,
          lockedUntil: record.locked_until
        });
      }

      // If window passed, reset attempts
      if (now - record.last_attempt > WINDOW_MS) {
        db.prepare('UPDATE login_attempts SET attempts = 0, locked_until = 0 WHERE ip = ?').run(ip);
      }
    }

    next();
  } catch (err) {
    console.error('Rate limit error:', err);
    next();
  }
}

// Helper to record failed login
function recordFailedLogin(req) {
  const ip = getClientIp(req);
  const now = Date.now();
  const MAX_ATTEMPTS = 5;
  const LOCKOUT_MS = 15 * 60 * 1000;

  try {
    const record = db.prepare('SELECT * FROM login_attempts WHERE ip = ?').get(ip);
    if (!record) {
      db.prepare('INSERT INTO login_attempts (ip, attempts, last_attempt, locked_until) VALUES (?, 1, ?, 0)').run(ip, now);
    } else {
      const attempts = record.attempts + 1;
      const lockedUntil = attempts >= MAX_ATTEMPTS ? now + LOCKOUT_MS : 0;
      db.prepare('UPDATE login_attempts SET attempts = ?, last_attempt = ?, locked_until = ? WHERE ip = ?').run(attempts, now, lockedUntil, ip);
    }
  } catch (err) {
    console.error('Record failed login error:', err);
  }
}

// Helper to reset failed login upon successful authentication
function resetLoginAttempts(req) {
  const ip = getClientIp(req);
  try {
    db.prepare('DELETE FROM login_attempts WHERE ip = ?').run(ip);
  } catch (err) {}
}

module.exports = {
  requireAuth,
  rateLimitLogin,
  recordFailedLogin,
  resetLoginAttempts,
  ALLOWED_ORIGINS,
  isOriginAllowed
};
