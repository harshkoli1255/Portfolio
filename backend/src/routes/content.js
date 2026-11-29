const express = require('express');
const router = express.Router();
const {
  Profile,
  Project,
  OpenSourceContribution,
  Skill,
  Experience,
  Education,
  Achievement,
  Hackathon,
  Certification,
  SiteSetting,
  getNextId,
} = require('../db');
const { requireAuth } = require('../middleware/auth');

async function getSiteSettings() {
  const rows = await SiteSetting.find().lean();
  const settings = {};
  for (const r of rows) {
    try {
      settings[r.key] = JSON.parse(r.value);
    } catch (e) {
      settings[r.key] = r.value;
    }
  }
  return settings;
}

// GET /api/content/public
router.get('/public', async (req, res) => {
  try {
    const [
      profile,
      skills,
      experiences,
      education,
      achievements,
      hackathons,
      certifications,
      settings,
    ] = await Promise.all([
      Profile.findOne({ id: 1 }).lean(),
      Skill.find().sort({ order_index: 1 }).lean(),
      Experience.find().sort({ order_index: 1 }).lean(),
      Education.find().sort({ order_index: 1 }).lean(),
      Achievement.find().sort({ order_index: 1 }).lean(),
      Hackathon.find().sort({ order_index: 1 }).lean(),
      Certification.find().sort({ order_index: 1 }).lean(),
      getSiteSettings(),
    ]);

    res.json({
      profile: profile || {},
      skills,
      experiences,
      education,
      achievements,
      hackathons,
      certifications,
      settings
    });
  } catch (err) {
    console.error('Error fetching public content:', err);
    res.status(500).json({ error: 'Failed to fetch public content' });
  }
});

// GET /api/content/all - Admin
router.get('/all', requireAuth, async (req, res) => {
  try {
    const [
      skills,
      experiences,
      education,
      achievements,
      hackathons,
      certifications,
      settings,
      projectsDemo,
      skillsDemo,
      experiencesDemo,
      educationDemo,
      achievementsDemo,
      hackathonsDemo,
      certificationsDemo,
      openSourceDemo,
    ] = await Promise.all([
      Skill.find().sort({ order_index: 1 }).lean(),
      Experience.find().sort({ order_index: 1 }).lean(),
      Education.find().sort({ order_index: 1 }).lean(),
      Achievement.find().sort({ order_index: 1 }).lean(),
      Hackathon.find().sort({ order_index: 1 }).lean(),
      Certification.find().sort({ order_index: 1 }).lean(),
      getSiteSettings(),
      Project.countDocuments({ is_demo: 1 }),
      Skill.countDocuments({ is_demo: 1 }),
      Experience.countDocuments({ is_demo: 1 }),
      Education.countDocuments({ is_demo: 1 }),
      Achievement.countDocuments({ is_demo: 1 }),
      Hackathon.countDocuments({ is_demo: 1 }),
      Certification.countDocuments({ is_demo: 1 }),
      OpenSourceContribution.countDocuments({ is_demo: 1 }),
    ]);

    const demoCounts = {
      projects: projectsDemo,
      skills: skillsDemo,
      experiences: experiencesDemo,
      education: educationDemo,
      achievements: achievementsDemo,
      hackathons: hackathonsDemo,
      certifications: certificationsDemo,
      openSource: openSourceDemo,
    };

    res.json({
      skills,
      experiences,
      education,
      achievements,
      hackathons,
      certifications,
      settings,
      demoCounts,
      hasDemoData: Object.values(demoCounts).some(c => c > 0)
    });
  } catch (err) {
    console.error('Error fetching admin content:', err);
    res.status(500).json({ error: 'Failed to fetch content collections' });
  }
});

// POST /api/content/clear-demo - Admin
router.post('/clear-demo', requireAuth, async (req, res) => {
  try {
    const [p, s, e, ed, a, h, c, os] = await Promise.all([
      Project.deleteMany({ is_demo: 1 }),
      Skill.deleteMany({ is_demo: 1 }),
      Experience.deleteMany({ is_demo: 1 }),
      Education.deleteMany({ is_demo: 1 }),
      Achievement.deleteMany({ is_demo: 1 }),
      Hackathon.deleteMany({ is_demo: 1 }),
      Certification.deleteMany({ is_demo: 1 }),
      OpenSourceContribution.deleteMany({ is_demo: 1 }),
      Profile.updateOne({ id: 1 }, { $set: { is_demo: 0 } }),
    ]);

    res.json({
      success: true,
      message: 'All demonstration seed data has been permanently cleared.',
      purged: {
        projects: p.deletedCount,
        skills: s.deletedCount,
        experiences: e.deletedCount,
        education: ed.deletedCount,
        achievements: a.deletedCount,
        hackathons: h.deletedCount,
        certifications: c.deletedCount,
        openSource: os.deletedCount,
      }
    });
  } catch (err) {
    console.error('Error clearing demo data:', err);
    res.status(500).json({ error: 'Failed to purge demo data' });
  }
});

function makeCRUDRoutes(tableName, Model, allowedFields) {
  router.post(`/${tableName}`, requireAuth, async (req, res) => {
    try {
      const data = req.body;
      const fields = allowedFields.filter(f => data[f] !== undefined);
      if (fields.length === 0) return res.status(400).json({ error: 'Payload missing required fields' });

      const maxDoc = await Model.findOne().sort({ order_index: -1 }).select('order_index').lean();
      const orderIndex = (maxDoc?.order_index || 0) + 1;
      const id = await getNextId(tableName);

      const payload = { id, order_index: orderIndex, is_demo: 0 };
      for (const f of fields) payload[f] = data[f];

      const created = await Model.create(payload);
      res.status(201).json(created.toObject());
    } catch (err) {
      console.error(`Error creating in ${tableName}:`, err);
      res.status(500).json({ error: `Failed to create item in ${tableName}` });
    }
  });

  router.put(`/${tableName}/:id`, requireAuth, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const existing = await Model.findOne({ id }).lean();
      if (!existing) return res.status(404).json({ error: 'Item not found' });

      const data = req.body;
      const updates = {};
      for (const f of [...allowedFields, 'order_index']) {
        if (data[f] !== undefined) updates[f] = data[f];
      }

      const updated = Object.keys(updates).length > 0
        ? await Model.findOneAndUpdate({ id }, { $set: updates }, { returnDocument: 'after' }).lean()
        : existing;

      res.json(updated);
    } catch (err) {
      console.error(`Error updating in ${tableName}:`, err);
      res.status(500).json({ error: `Failed to update item in ${tableName}` });
    }
  });

  router.delete(`/${tableName}/:id`, requireAuth, async (req, res) => {
    try {
      const id = Number(req.params.id);
      await Model.deleteOne({ id });
      res.json({ success: true, message: 'Item deleted' });
    } catch (err) {
      res.status(500).json({ error: `Failed to delete item in ${tableName}` });
    }
  });
}

makeCRUDRoutes('skills', Skill, ['category', 'name', 'level', 'icon']);
makeCRUDRoutes('experiences', Experience, ['role', 'company', 'period', 'description']);
makeCRUDRoutes('education', Education, ['degree', 'institution', 'period', 'description']);
makeCRUDRoutes('achievements', Achievement, ['title', 'organization', 'date', 'description', 'proof_url']);
makeCRUDRoutes('hackathons', Hackathon, ['project_name', 'hackathon', 'award', 'date', 'link', 'description']);
makeCRUDRoutes('certifications', Certification, ['name', 'issuer', 'issue_date', 'credential_id', 'credential_url']);

router.get('/settings', requireAuth, async (req, res) => {
  try {
    res.json(await getSiteSettings());
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

router.put('/settings', requireAuth, async (req, res) => {
  try {
    const settings = req.body;
    await Promise.all(
      Object.entries(settings).map(([key, val]) => {
        const valStr = typeof val === 'object' ? JSON.stringify(val) : String(val);
        return SiteSetting.updateOne({ key }, { $set: { key, value: valStr } }, { upsert: true });
      })
    );

    res.json({ success: true, settings: await getSiteSettings() });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

module.exports = router;
