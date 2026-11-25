const express = require('express');
const router = express.Router();
const db = require('../db');
const { requireAuth } = require('../middleware/auth');

// Helper to parse JSON fields safely
function formatProject(p) {
  if (!p) return null;
  return {
    ...p,
    tags: typeof p.tags === 'string' ? JSON.parse(p.tags || '[]') : p.tags,
    metrics: typeof p.metrics === 'string' ? JSON.parse(p.metrics || '{}') : p.metrics,
    featured: Boolean(p.featured),
    published: Boolean(p.published),
    is_demo: Boolean(p.is_demo)
  };
}

// GET /api/projects - Public: returns only published projects, ordered by order_index
router.get('/', (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT * FROM projects 
      WHERE published = 1 
      ORDER BY order_index ASC, id ASC
    `).all();
    res.json(rows.map(formatProject));
  } catch (err) {
    console.error('Error fetching public projects:', err);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// GET /api/projects/all - ADMIN PROTECTED: returns all projects including drafts
router.get('/all', requireAuth, (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM projects ORDER BY order_index ASC, id ASC').all();
    res.json(rows.map(formatProject));
  } catch (err) {
    console.error('Error fetching all projects:', err);
    res.status(500).json({ error: 'Failed to fetch all projects' });
  }
});

// GET /api/projects/:id - Public view of individual project (or admin preview)
router.get('/:id', (req, res) => {
  try {
    const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(req.params.id);
    if (!row) {
      return res.status(404).json({ error: 'Project not found' });
    }
    // If not published and not authenticated, forbid access
    if (!row.published) {
      const token = req.cookies?.mirai_session || req.headers.authorization?.replace(/^Bearer\s+/i, '');
      const session = token ? db.prepare('SELECT id FROM sessions WHERE id = ? AND expires_at > CURRENT_TIMESTAMP').get(token) : null;
      if (!session) {
        return res.status(404).json({ error: 'Project not found or unpublished draft' });
      }
    }
    res.json(formatProject(row));
  } catch (err) {
    console.error('Error fetching project by id:', err);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

// POST /api/projects - ADMIN PROTECTED: Create project
router.post('/', requireAuth, (req, res) => {
  try {
    const {
      title,
      slug,
      description,
      content,
      tags = [],
      category = 'Full-Stack',
      cover_image = '',
      github_url = '',
      live_url = '',
      github_id = null,
      featured = 0,
      published = 0,
      metrics = {}
    } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    // Check duplicate github_id if present
    if (github_id) {
      const existing = db.prepare('SELECT id, title FROM projects WHERE github_id = ?').get(github_id);
      if (existing) {
        return res.status(409).json({
          error: `Project already imported as "${existing.title}" (ID: ${existing.id})`,
          existingId: existing.id
        });
      }
    }

    const projectSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString(36);

    const maxOrder = db.prepare('SELECT COALESCE(MAX(order_index), 0) as max_order FROM projects').get();
    const newOrderIndex = (maxOrder.max_order || 0) + 1;

    const stmt = db.prepare(`
      INSERT INTO projects (
        title, slug, description, content, tags, category, cover_image, 
        github_url, live_url, github_id, featured, published, order_index, is_demo, metrics
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)
    `);

    const result = stmt.run(
      title,
      projectSlug,
      description || '',
      content || '',
      JSON.stringify(tags),
      category,
      cover_image,
      github_url,
      live_url,
      github_id,
      featured ? 1 : 0,
      published ? 1 : 0,
      newOrderIndex,
      JSON.stringify(metrics)
    );

    const created = db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(formatProject(created));
  } catch (err) {
    console.error('Error creating project:', err);
    res.status(500).json({ error: err.message || 'Failed to create project' });
  }
});

// PUT /api/projects/:id - ADMIN PROTECTED: Update project
router.put('/:id', requireAuth, (req, res) => {
  try {
    const id = req.params.id;
    const existing = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const {
      title = existing.title,
      slug = existing.slug,
      description = existing.description,
      content = existing.content,
      tags = existing.tags,
      category = existing.category,
      cover_image = existing.cover_image,
      github_url = existing.github_url,
      live_url = existing.live_url,
      github_id = existing.github_id,
      featured = existing.featured,
      published = existing.published,
      order_index = existing.order_index,
      metrics = existing.metrics
    } = req.body;

    const tagsStr = typeof tags === 'object' ? JSON.stringify(tags) : tags;
    const metricsStr = typeof metrics === 'object' ? JSON.stringify(metrics) : metrics;

    const stmt = db.prepare(`
      UPDATE projects
      SET title = ?, slug = ?, description = ?, content = ?, tags = ?, category = ?,
          cover_image = ?, github_url = ?, live_url = ?, github_id = ?, featured = ?, published = ?,
          order_index = ?, metrics = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);

    stmt.run(
      title,
      slug,
      description,
      content,
      tagsStr,
      category,
      cover_image,
      github_url,
      live_url,
      github_id,
      featured ? 1 : 0,
      published ? 1 : 0,
      order_index,
      metricsStr,
      id
    );

    const updated = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
    res.json(formatProject(updated));
  } catch (err) {
    console.error('Error updating project:', err);
    res.status(500).json({ error: 'Failed to update project' });
  }
});

// PATCH /api/projects/:id/publish - ADMIN PROTECTED: Toggle publish
router.patch('/:id/publish', requireAuth, (req, res) => {
  try {
    const id = req.params.id;
    const existing = db.prepare('SELECT published FROM projects WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const newStatus = req.body.published !== undefined ? (req.body.published ? 1 : 0) : (existing.published ? 0 : 1);
    db.prepare('UPDATE projects SET published = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(newStatus, id);

    const updated = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
    res.json(formatProject(updated));
  } catch (err) {
    console.error('Error toggling publish state:', err);
    res.status(500).json({ error: 'Failed to toggle publish status' });
  }
});

// PATCH /api/projects/:id/feature - ADMIN PROTECTED: Toggle feature
router.patch('/:id/feature', requireAuth, (req, res) => {
  try {
    const id = req.params.id;
    const existing = db.prepare('SELECT featured FROM projects WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const newStatus = req.body.featured !== undefined ? (req.body.featured ? 1 : 0) : (existing.featured ? 0 : 1);
    db.prepare('UPDATE projects SET featured = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(newStatus, id);

    const updated = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
    res.json(formatProject(updated));
  } catch (err) {
    console.error('Error toggling feature state:', err);
    res.status(500).json({ error: 'Failed to toggle featured status' });
  }
});

// POST /api/projects/reorder - ADMIN PROTECTED: Batch reorder
router.post('/reorder', requireAuth, (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ error: 'Items array is required' });
    }

    const updateStmt = db.prepare('UPDATE projects SET order_index = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
    for (const item of items) {
      updateStmt.run(item.order_index, item.id);
    }

    const allRows = db.prepare('SELECT * FROM projects ORDER BY order_index ASC, id ASC').all();
    res.json({ success: true, projects: allRows.map(formatProject) });
  } catch (err) {
    console.error('Error reordering projects:', err);
    res.status(500).json({ error: 'Failed to reorder projects' });
  }
});

// DELETE /api/projects/:id - ADMIN PROTECTED: Delete project
router.delete('/:id', requireAuth, (req, res) => {
  try {
    const id = req.params.id;
    const existing = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Project not found' });
    }

    db.prepare('DELETE FROM projects WHERE id = ?').run(id);
    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (err) {
    console.error('Error deleting project:', err);
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

// POST /api/projects/import - ADMIN PROTECTED: Manual JSON projects import
router.post('/import', requireAuth, (req, res) => {
  try {
    const { projects } = req.body;
    if (!Array.isArray(projects) || projects.length === 0) {
      return res.status(400).json({ error: 'Projects array is required' });
    }

    const maxOrder = db.prepare('SELECT COALESCE(MAX(order_index), 0) as max_order FROM projects').get();
    let currentOrder = (maxOrder.max_order || 0);

    const insertStmt = db.prepare(`
      INSERT INTO projects (
        title, slug, description, content, tags, category, cover_image, 
        github_url, live_url, github_id, featured, published, order_index, is_demo, metrics
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)
    `);

    const imported = [];
    for (const p of projects) {
      currentOrder += 1;
      const slug = p.slug || (p.title || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString(36);
      const result = insertStmt.run(
        p.title || 'Untitled Project',
        slug,
        p.description || '',
        p.content || '',
        JSON.stringify(p.tags || []),
        p.category || 'Full-Stack',
        p.cover_image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
        p.github_url || '',
        p.live_url || '',
        p.github_id || null,
        p.featured ? 1 : 0,
        p.published ? 1 : 0, // Remain draft by default if not set
        currentOrder,
        JSON.stringify(p.metrics || { stars: p.stars || 0, status: 'Draft' })
      );
      const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid);
      imported.push(formatProject(row));
    }

    res.status(201).json({ success: true, count: imported.length, projects: imported });
  } catch (err) {
    console.error('Error importing projects:', err);
    res.status(500).json({ error: err.message || 'Failed to import projects' });
  }
});

module.exports = router;
