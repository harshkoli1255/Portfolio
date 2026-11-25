const express = require('express');
const router = express.Router();
const db = require('../db');
const { requireAuth } = require('../middleware/auth');

// GET /api/profile - Public: Returns developer profile info, skills, and experiences
router.get('/', (req, res) => {
  try {
    const profile = db.prepare('SELECT * FROM profile WHERE id = 1').get() || {};
    const skills = db.prepare('SELECT * FROM skills ORDER BY order_index ASC').all();
    const experiences = db.prepare('SELECT * FROM experiences ORDER BY order_index ASC').all();

    res.json({
      profile,
      skills,
      experiences
    });
  } catch (err) {
    console.error('Error fetching profile:', err);
    res.status(500).json({ error: 'Failed to fetch profile data' });
  }
});

// PUT /api/profile - ADMIN PROTECTED: Update profile details
router.put('/', requireAuth, (req, res) => {
  try {
    const {
      name,
      title,
      tagline,
      bio,
      location,
      email,
      github,
      twitter,
      linkedin,
      status,
      avatar_url,
      resume_url
    } = req.body;

    const existing = db.prepare('SELECT * FROM profile WHERE id = 1').get();

    db.prepare(`
      UPDATE profile
      SET name = ?, title = ?, tagline = ?, bio = ?, location = ?, email = ?,
          github = ?, twitter = ?, linkedin = ?, status = ?, avatar_url = ?, resume_url = ?
      WHERE id = 1
    `).run(
      name !== undefined ? name : existing.name,
      title !== undefined ? title : existing.title,
      tagline !== undefined ? tagline : existing.tagline,
      bio !== undefined ? bio : existing.bio,
      location !== undefined ? location : existing.location,
      email !== undefined ? email : existing.email,
      github !== undefined ? github : existing.github,
      twitter !== undefined ? twitter : existing.twitter,
      linkedin !== undefined ? linkedin : existing.linkedin,
      status !== undefined ? status : existing.status,
      avatar_url !== undefined ? avatar_url : existing.avatar_url,
      resume_url !== undefined ? resume_url : existing.resume_url
    );

    const updated = db.prepare('SELECT * FROM profile WHERE id = 1').get();
    res.json({ success: true, profile: updated });
  } catch (err) {
    console.error('Error updating profile:', err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

module.exports = router;
