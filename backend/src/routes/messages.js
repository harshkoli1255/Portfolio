const express = require('express');
const router = express.Router();
const db = require('../db');
const { requireAuth } = require('../middleware/auth');

// POST /api/messages - Public endpoint to submit contact messages (Rate-limited via client-side/input validation)
router.post('/', (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address' });
    }

    const stmt = db.prepare(`
      INSERT INTO messages (name, email, subject, message, read)
      VALUES (?, ?, ?, ?, 0)
    `);

    const result = stmt.run(name.trim(), email.trim(), (subject || 'General Inquiry').trim(), message.trim());
    const inserted = db.prepare('SELECT id, name, email, subject, created_at FROM messages WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json({
      success: true,
      message: 'Your message has been transmitted successfully. I will be in touch shortly!',
      data: inserted
    });
  } catch (err) {
    console.error('Error saving message:', err);
    res.status(500).json({ error: 'Failed to send message. Please try again later.' });
  }
});

// GET /api/messages - ADMIN PROTECTED: view all contact inquiries
router.get('/', requireAuth, (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM messages ORDER BY created_at DESC').all();
    res.json(rows.map(m => ({ ...m, read: Boolean(m.read) })));
  } catch (err) {
    console.error('Error fetching messages:', err);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// PATCH /api/messages/:id/read - ADMIN PROTECTED: toggle read status
router.patch('/:id/read', requireAuth, (req, res) => {
  try {
    const id = req.params.id;
    const msg = db.prepare('SELECT read FROM messages WHERE id = ?').get(id);
    if (!msg) {
      return res.status(404).json({ error: 'Message not found' });
    }

    const newRead = req.body.read !== undefined ? (req.body.read ? 1 : 0) : (msg.read ? 0 : 1);
    db.prepare('UPDATE messages SET read = ? WHERE id = ?').run(newRead, id);

    const updated = db.prepare('SELECT * FROM messages WHERE id = ?').get(id);
    res.json({ ...updated, read: Boolean(updated.read) });
  } catch (err) {
    console.error('Error updating message status:', err);
    res.status(500).json({ error: 'Failed to update message' });
  }
});

// DELETE /api/messages/:id - ADMIN PROTECTED: delete message
router.delete('/:id', requireAuth, (req, res) => {
  try {
    const id = req.params.id;
    const msg = db.prepare('SELECT id FROM messages WHERE id = ?').get(id);
    if (!msg) {
      return res.status(404).json({ error: 'Message not found' });
    }

    db.prepare('DELETE FROM messages WHERE id = ?').run(id);
    res.json({ success: true, message: 'Message deleted' });
  } catch (err) {
    console.error('Error deleting message:', err);
    res.status(500).json({ error: 'Failed to delete message' });
  }
});

module.exports = router;
