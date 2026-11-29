const { Session, Admin, LoginAttempt } = require('../db');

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
  'https://portfolio-shrj.vercel.app',
  ...extraOrigins.filter((entry) => !entry.includes('*')),
]);

const WILDCARD_ORIGIN_PATTERNS = [
  /^https:\/\/portfolio-[a-z0-9-]+\.vercel\.app$/i,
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
async function requireAuth(req, res, next) {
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

  const token = req.cookies?.mirai_session || req.headers.authorization?.replace(/^Bearer\s+/i, '');

  if (!token) {
    return res.status(401).json({
      error: 'Unauthorized: Administrator authentication required.',
      code: 'AUTH_REQUIRED'
    });
  }

  try {
    const session = await Session.findOne({
      id: token,
      expires_at: { $gt: new Date() }
    }).lean();

    if (!session) {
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

    const admin = await Admin.findOne({ id: session.admin_id }).lean();
    if (!admin) {
      return res.status(401).json({
        error: 'Session expired or invalid. Please sign in again.',
        code: 'SESSION_EXPIRED'
      });
    }

    const newExpiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await Session.updateOne({ id: token }, { $set: { expires_at: newExpiresAt } });

    req.admin = {
      id: admin.id,
      username: admin.username
    };
    req.sessionId = token;

    next();
  } catch (err) {
    console.error('Auth verification error:', err);
    return res.status(500).json({ error: 'Authentication internal failure' });
  }
}

// Rate Limiting Middleware for Login (Brute-force protection)
async function rateLimitLogin(req, res, next) {
  const ip = getClientIp(req);
  const now = Date.now();
  const WINDOW_MS = 15 * 60 * 1000;

  try {
    const record = await LoginAttempt.findOne({ ip }).lean();

    if (record) {
      if (record.locked_until > now) {
        const remainingMinutes = Math.ceil((record.locked_until - now) / 60000);
        return res.status(429).json({
          error: `Too many failed login attempts. IP temporarily locked. Try again in ${remainingMinutes} minute(s).`,
          lockedUntil: record.locked_until
        });
      }

      if (now - record.last_attempt > WINDOW_MS) {
        await LoginAttempt.updateOne({ ip }, { $set: { attempts: 0, locked_until: 0 } });
      }
    }
    next();
  } catch (err) {
    console.error('Rate limit error:', err);
    next();
  }
}

// Helper to record failed login attempt
async function recordFailedLogin(req) {
  const ip = getClientIp(req);
  const now = Date.now();
  const MAX_ATTEMPTS = 5;
  const LOCKOUT_MS = 15 * 60 * 1000;

  try {
    const record = await LoginAttempt.findOne({ ip }).lean();
    if (!record) {
      await LoginAttempt.create({ ip, attempts: 1, last_attempt: now, locked_until: 0 });
    } else {
      const attempts = record.attempts + 1;
      const lockedUntil = attempts >= MAX_ATTEMPTS ? now + LOCKOUT_MS : 0;
      await LoginAttempt.updateOne(
        { ip },
        { $set: { attempts, last_attempt: now, locked_until: lockedUntil } }
      );
    }
  } catch (err) {
    console.error('Record failed login error:', err);
  }
}

// Helper to reset failed login upon successful authentication
async function resetLoginAttempts(req) {
  const ip = getClientIp(req);
  try {
    await LoginAttempt.deleteOne({ ip });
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
