const express = require('express');
const router = express.Router();
const { Profile, Skill, Experience } = require('../db');
const { requireAuth } = require('../middleware/auth');

// GET /api/profile - Public: Returns developer profile info, skills, and experiences
router.get('/', async (req, res) => {
  try {
    const [profile, skills, experiences] = await Promise.all([
      Profile.findOne({ id: 1 }).lean(),
      Skill.find().sort({ order_index: 1 }).lean(),
      Experience.find().sort({ order_index: 1 }).lean(),
    ]);

    res.json({
      profile: profile || {},
      skills,
      experiences
    });
  } catch (err) {
    console.error('Error fetching profile:', err);
    res.status(500).json({ error: 'Failed to fetch profile data' });
  }
});

// PUT /api/profile - ADMIN PROTECTED: Update profile details
router.put('/', requireAuth, async (req, res) => {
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

    const existing = (await Profile.findOne({ id: 1 }).lean()) || {};

    const updated = await Profile.findOneAndUpdate(
      { id: 1 },
      {
        $set: {
          id: 1,
          name: name !== undefined ? name : existing.name,
          title: title !== undefined ? title : existing.title,
          tagline: tagline !== undefined ? tagline : existing.tagline,
          bio: bio !== undefined ? bio : existing.bio,
          location: location !== undefined ? location : existing.location,
          email: email !== undefined ? email : existing.email,
          github: github !== undefined ? github : existing.github,
          twitter: twitter !== undefined ? twitter : existing.twitter,
          linkedin: linkedin !== undefined ? linkedin : existing.linkedin,
          status: status !== undefined ? status : existing.status,
          avatar_url: avatar_url !== undefined ? avatar_url : existing.avatar_url,
          resume_url: resume_url !== undefined ? resume_url : existing.resume_url,
        }
      },
      { upsert: true, returnDocument: 'after' }
    ).lean();

    res.json({ success: true, profile: updated });
  } catch (err) {
    console.error('Error updating profile:', err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

module.exports = router;
