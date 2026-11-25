const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcryptjs');
const crypto = require('node:crypto');
const { requireAuth, rateLimitLogin, recordFailedLogin, resetLoginAttempts } = require('../middleware/auth');

// POST /api/auth/login - Secure Administrator Authentication
router.post('/login', rateLimitLogin, async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(username.trim());

    if (!admin) {
      recordFailedLogin(req);
      return res.status(401).json({ error: 'Invalid administrative credentials' });
    }

    const isMatch = await bcrypt.compare(password, admin.password_hash);
    if (!isMatch) {
      recordFailedLogin(req);
      return res.status(401).json({ error: 'Invalid administrative credentials' });
    }

    // Reset rate limiter on successful authentication
    resetLoginAttempts(req);

    // Generate secure session token (32 bytes cryptographically random hex)
    const sessionToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(); // 7 days
    const ip = req.ip || req.socket.remoteAddress || '127.0.0.1';
    const userAgent = req.headers['user-agent'] || 'Unknown';

    // Store session in SQLite
    db.prepare(`
      INSERT INTO sessions (id, admin_id, expires_at, ip_address, user_agent)
      VALUES (?, ?, ?, ?, ?)
    `).run(sessionToken, admin.id, expiresAt, ip, userAgent);

    // Set secure HttpOnly cookie
    res.cookie('mirai_session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/'
    });

    res.json({
      success: true,
      token: sessionToken,
      admin: {
        id: admin.id,
        username: admin.username
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login authentication failure' });
  }
});

// GET /api/auth/me - Verify active session and return admin identity
router.get('/me', requireAuth, (req, res) => {
  res.json({
    authenticated: true,
    admin: req.admin
  });
});

// POST /api/auth/logout - Securely revoke session
router.post('/logout', (req, res) => {
  const token = req.cookies?.mirai_session || req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (token) {
    try {
      db.prepare('DELETE FROM sessions WHERE id = ?').run(token);
    } catch (e) {}
  }

  res.clearCookie('mirai_session', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/'
  });

  res.json({ success: true, message: 'Logged out successfully' });
});

// POST /api/auth/change-password - Change administrator password
router.post('/change-password', requireAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword || newPassword.length < 8) {
      return res.status(400).json({ error: 'New password must be at least 8 characters long.' });
    }

    const admin = db.prepare('SELECT * FROM admins WHERE id = ?').get(req.admin.id);
    const isMatch = await bcrypt.compare(currentPassword, admin.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Current password is incorrect' });
    }

    const salt = await bcrypt.genSalt(12);
    const newHash = await bcrypt.hash(newPassword, salt);

    db.prepare('UPDATE admins SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(newHash, admin.id);

    // Revoke all other sessions for security
    db.prepare('DELETE FROM sessions WHERE admin_id = ? AND id != ?').run(admin.id, req.sessionId);

    res.json({ success: true, message: 'Password updated successfully' });
  } catch (err) {
    console.error('Change password error:', err);
    res.status(500).json({ error: 'Failed to update password' });
  }
});

module.exports = router;
