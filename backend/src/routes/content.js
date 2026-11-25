const express = require('express');
const router = express.Router();
const db = require('../db');
const { requireAuth } = require('../middleware/auth');

// Helper to get all settings as object
function getSiteSettings() {
  const rows = db.prepare('SELECT key, value FROM site_settings').all();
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

// GET /api/content/public - Public endpoint returning all verified curriculum vitae sections
router.get('/public', (req, res) => {
  try {
    const profile = db.prepare('SELECT * FROM profile WHERE id = 1').get() || {};
    const skills = db.prepare('SELECT * FROM skills ORDER BY order_index ASC').all();
    const experiences = db.prepare('SELECT * FROM experiences ORDER BY order_index ASC').all();
    const education = db.prepare('SELECT * FROM education ORDER BY order_index ASC').all();
    const achievements = db.prepare('SELECT * FROM achievements ORDER BY order_index ASC').all();
    const hackathons = db.prepare('SELECT * FROM hackathons ORDER BY order_index ASC').all();
    const certifications = db.prepare('SELECT * FROM certifications ORDER BY order_index ASC').all();
    const settings = getSiteSettings();

    res.json({
      profile,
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

// GET /api/content/all - Admin: returns all CMS collections with demo indicators
router.get('/all', requireAuth, (req, res) => {
  try {
    const skills = db.prepare('SELECT * FROM skills ORDER BY order_index ASC').all();
    const experiences = db.prepare('SELECT * FROM experiences ORDER BY order_index ASC').all();
    const education = db.prepare('SELECT * FROM education ORDER BY order_index ASC').all();
    const achievements = db.prepare('SELECT * FROM achievements ORDER BY order_index ASC').all();
    const hackathons = db.prepare('SELECT * FROM hackathons ORDER BY order_index ASC').all();
    const certifications = db.prepare('SELECT * FROM certifications ORDER BY order_index ASC').all();
    const settings = getSiteSettings();

    // Check count of demo data items across database
    const demoCounts = {
      projects: db.prepare('SELECT COUNT(*) as count FROM projects WHERE is_demo = 1').get().count,
      skills: db.prepare('SELECT COUNT(*) as count FROM skills WHERE is_demo = 1').get().count,
      experiences: db.prepare('SELECT COUNT(*) as count FROM experiences WHERE is_demo = 1').get().count,
      education: db.prepare('SELECT COUNT(*) as count FROM education WHERE is_demo = 1').get().count,
      achievements: db.prepare('SELECT COUNT(*) as count FROM achievements WHERE is_demo = 1').get().count,
      hackathons: db.prepare('SELECT COUNT(*) as count FROM hackathons WHERE is_demo = 1').get().count,
      certifications: db.prepare('SELECT COUNT(*) as count FROM certifications WHERE is_demo = 1').get().count,
      openSource: db.prepare('SELECT COUNT(*) as count FROM open_source_contributions WHERE is_demo = 1').get().count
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

// POST /api/content/clear-demo - Admin: purge all demonstration data in one click
router.post('/clear-demo', requireAuth, (req, res) => {
  try {
    const deletedProjects = db.prepare('DELETE FROM projects WHERE is_demo = 1').run().changes;
    const deletedSkills = db.prepare('DELETE FROM skills WHERE is_demo = 1').run().changes;
    const deletedExperiences = db.prepare('DELETE FROM experiences WHERE is_demo = 1').run().changes;
    const deletedEducation = db.prepare('DELETE FROM education WHERE is_demo = 1').run().changes;
    const deletedAchievements = db.prepare('DELETE FROM achievements WHERE is_demo = 1').run().changes;
    const deletedHackathons = db.prepare('DELETE FROM hackathons WHERE is_demo = 1').run().changes;
    const deletedCertifications = db.prepare('DELETE FROM certifications WHERE is_demo = 1').run().changes;
    const deletedPRs = db.prepare('DELETE FROM open_source_contributions WHERE is_demo = 1').run().changes;

    // Reset demo flags on profile
    db.prepare('UPDATE profile SET is_demo = 0 WHERE id = 1').run();

    res.json({
      success: true,
      message: 'All demonstration seed data has been permanently cleared.',
      purged: {
        projects: deletedProjects,
        skills: deletedSkills,
        experiences: deletedExperiences,
        education: deletedEducation,
        achievements: deletedAchievements,
        hackathons: deletedHackathons,
        certifications: deletedCertifications,
        openSource: deletedPRs
      }
    });
  } catch (err) {
    console.error('Error clearing demo data:', err);
    res.status(500).json({ error: 'Failed to purge demo data' });
  }
});

// Generic entity generator for CMS tables
function makeCRUDRoutes(tableName, allowedFields) {
  // POST create
  router.post(`/${tableName}`, requireAuth, (req, res) => {
    try {
      const data = req.body;
      const fields = allowedFields.filter(f => data[f] !== undefined);
      if (fields.length === 0) return res.status(400).json({ error: 'Payload missing required fields' });

      // Calculate max order_index
      const maxOrder = db.prepare(`SELECT COALESCE(MAX(order_index), 0) as max_order FROM ${tableName}`).get();
      const orderIndex = (maxOrder.max_order || 0) + 1;

      const keys = [...fields, 'order_index', 'is_demo'];
      const placeholders = keys.map(() => '?').join(', ');
      const values = [...fields.map(f => data[f]), orderIndex, 0];

      const stmt = db.prepare(`INSERT INTO ${tableName} (${keys.join(', ')}) VALUES (${placeholders})`);
      const result = stmt.run(...values);
      const created = db.prepare(`SELECT * FROM ${tableName} WHERE id = ?`).get(result.lastInsertRowid);
      res.status(201).json(created);
    } catch (err) {
      console.error(`Error creating in ${tableName}:`, err);
      res.status(500).json({ error: `Failed to create item in ${tableName}` });
    }
  });

  // PUT update
  router.put(`/${tableName}/:id`, requireAuth, (req, res) => {
    try {
      const id = req.params.id;
      const existing = db.prepare(`SELECT * FROM ${tableName} WHERE id = ?`).get(id);
      if (!existing) return res.status(404).json({ error: 'Item not found' });

      const data = req.body;
      const updates = [];
      const values = [];

      for (const f of [...allowedFields, 'order_index']) {
        if (data[f] !== undefined) {
          updates.push(`${f} = ?`);
          values.push(data[f]);
        }
      }

      if (updates.length > 0) {
        values.push(id);
        db.prepare(`UPDATE ${tableName} SET ${updates.join(', ')} WHERE id = ?`).run(...values);
      }

      const updated = db.prepare(`SELECT * FROM ${tableName} WHERE id = ?`).get(id);
      res.json(updated);
    } catch (err) {
      console.error(`Error updating in ${tableName}:`, err);
      res.status(500).json({ error: `Failed to update item in ${tableName}` });
    }
  });

  // DELETE
  router.delete(`/${tableName}/:id`, requireAuth, (req, res) => {
    try {
      const id = req.params.id;
      db.prepare(`DELETE FROM ${tableName} WHERE id = ?`).run(id);
      res.json({ success: true, message: 'Item deleted' });
    } catch (err) {
      res.status(500).json({ error: `Failed to delete item in ${tableName}` });
    }
  });
}

makeCRUDRoutes('skills', ['category', 'name', 'level', 'icon']);
makeCRUDRoutes('experiences', ['role', 'company', 'period', 'description']);
makeCRUDRoutes('education', ['degree', 'institution', 'period', 'description']);
makeCRUDRoutes('achievements', ['title', 'organization', 'date', 'description', 'proof_url']);
makeCRUDRoutes('hackathons', ['project_name', 'hackathon', 'award', 'date', 'link', 'description']);
makeCRUDRoutes('certifications', ['name', 'issuer', 'issue_date', 'credential_id', 'credential_url']);

// Site Settings GET & PUT
router.get('/settings', requireAuth, (req, res) => {
  try {
    res.json(getSiteSettings());
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

router.put('/settings', requireAuth, (req, res) => {
  try {
    const settings = req.body;
    const stmt = db.prepare(`
      INSERT INTO site_settings (key, value) VALUES (?, ?)
      ON CONFLICT(key) DO UPDATE SET value = excluded.value
    `);

    for (const [key, val] of Object.entries(settings)) {
      const valStr = typeof val === 'object' ? JSON.stringify(val) : String(val);
      stmt.run(key, valStr);
    }

    res.json({ success: true, settings: getSiteSettings() });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

module.exports = router;
