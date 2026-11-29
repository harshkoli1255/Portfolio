const express = require('express');
const router = express.Router();
const { Message, getNextId } = require('../db');
const { requireAuth } = require('../middleware/auth');

// POST /api/messages - Public endpoint to submit contact messages
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address' });
    }

    const id = await getNextId('messages');
    const created = await Message.create({
      id,
      name: name.trim(),
      email: email.trim(),
      subject: (subject || 'General Inquiry').trim(),
      message: message.trim(),
      read: 0,
      created_at: new Date(),
    });

    res.status(201).json({
      success: true,
      message: 'Your message has been transmitted successfully. I will be in touch shortly!',
      data: {
        id: created.id,
        name: created.name,
        email: created.email,
        subject: created.subject,
        created_at: created.created_at,
      }
    });
  } catch (err) {
    console.error('Error saving message:', err);
    res.status(500).json({ error: 'Failed to send message. Please try again later.' });
  }
});

// GET /api/messages - ADMIN PROTECTED: view all contact inquiries
router.get('/', requireAuth, async (req, res) => {
  try {
    const rows = await Message.find().sort({ created_at: -1 }).lean();
    res.json(
      rows.map((m) => ({
        ...m,
        read: Boolean(m.read),
        starred: Boolean(m.starred),
        archived: Boolean(m.archived),
      }))
    );
  } catch (err) {
    console.error('Error fetching messages:', err);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// PATCH /api/messages/:id/read - ADMIN PROTECTED: toggle read status
router.patch('/:id/read', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const msg = await Message.findOne({ id }).lean();
    if (!msg) {
      return res.status(404).json({ error: 'Message not found' });
    }

    const newRead = req.body.read !== undefined ? (req.body.read ? 1 : 0) : (msg.read ? 0 : 1);
    const updated = await Message.findOneAndUpdate(
      { id },
      { $set: { read: newRead } },
      { returnDocument: 'after' }
    ).lean();

    res.json({
      ...updated,
      read: Boolean(updated.read),
      starred: Boolean(updated.starred),
      archived: Boolean(updated.archived),
    });
  } catch (err) {
    console.error('Error updating message status:', err);
    res.status(500).json({ error: 'Failed to update message' });
  }
});

// PATCH /api/messages/:id/star - ADMIN PROTECTED: toggle star status
router.patch('/:id/star', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const msg = await Message.findOne({ id }).lean();
    if (!msg) return res.status(404).json({ error: 'Message not found' });

    const newStar = req.body.starred !== undefined ? (req.body.starred ? 1 : 0) : (msg.starred ? 0 : 1);
    const updated = await Message.findOneAndUpdate(
      { id },
      { $set: { starred: newStar } },
      { returnDocument: 'after' }
    ).lean();

    res.json({
      ...updated,
      read: Boolean(updated.read),
      starred: Boolean(updated.starred),
      archived: Boolean(updated.archived),
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to star message' });
  }
});

// PATCH /api/messages/:id/archive - ADMIN PROTECTED: toggle archive status
router.patch('/:id/archive', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const msg = await Message.findOne({ id }).lean();
    if (!msg) return res.status(404).json({ error: 'Message not found' });

    const newArchive =
      req.body.archived !== undefined ? (req.body.archived ? 1 : 0) : (msg.archived ? 0 : 1);
    const updated = await Message.findOneAndUpdate(
      { id },
      { $set: { archived: newArchive } },
      { returnDocument: 'after' }
    ).lean();

    res.json({
      ...updated,
      read: Boolean(updated.read),
      starred: Boolean(updated.starred),
      archived: Boolean(updated.archived),
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to archive message' });
  }
});

// DELETE /api/messages/:id - ADMIN PROTECTED: delete message
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const msg = await Message.findOne({ id }).lean();
    if (!msg) {
      return res.status(404).json({ error: 'Message not found' });
    }

    await Message.deleteOne({ id });
    res.json({ success: true, message: 'Message deleted' });
  } catch (err) {
    console.error('Error deleting message:', err);
    res.status(500).json({ error: 'Failed to delete message' });
  }
});

module.exports = router;
