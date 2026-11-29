const express = require('express');
const router = express.Router();
const { Project, Session, getNextId } = require('../db');
const { requireAuth } = require('../middleware/auth');

function formatProject(p) {
  if (!p) return null;
  return {
    ...p,
    tags: typeof p.tags === 'string' ? JSON.parse(p.tags || '[]') : (p.tags || []),
    metrics: typeof p.metrics === 'string' ? JSON.parse(p.metrics || '{}') : (p.metrics || {}),
    featured: Boolean(p.featured),
    published: Boolean(p.published),
    is_demo: Boolean(p.is_demo)
  };
}

// GET /api/projects - Public: returns only published projects, ordered by order_index
router.get('/', async (req, res) => {
  try {
    const rows = await Project.find({ published: 1 })
      .sort({ order_index: 1, id: 1 })
      .lean();
    res.json(rows.map(formatProject));
  } catch (err) {
    console.error('Error fetching public projects:', err);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// GET /api/projects/all - ADMIN PROTECTED: returns all projects including drafts
router.get('/all', requireAuth, async (req, res) => {
  try {
    const rows = await Project.find().sort({ order_index: 1, id: 1 }).lean();
    res.json(rows.map(formatProject));
  } catch (err) {
    console.error('Error fetching all projects:', err);
    res.status(500).json({ error: 'Failed to fetch all projects' });
  }
});

// GET /api/projects/:id - Public view of individual project (or admin preview)
router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const row = await Project.findOne({ id }).lean();
    if (!row) {
      return res.status(404).json({ error: 'Project not found' });
    }
    if (!row.published) {
      const token = req.cookies?.mirai_session || req.headers.authorization?.replace(/^Bearer\s+/i, '');
      const session = token
        ? await Session.findOne({ id: token, expires_at: { $gt: new Date() } }).lean()
        : null;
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
router.post('/', requireAuth, async (req, res) => {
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

    if (github_id) {
      const existing = await Project.findOne({ github_id }).lean();
      if (existing) {
        return res.status(409).json({
          error: `Project already imported as "${existing.title}" (ID: ${existing.id})`,
          existingId: existing.id
        });
      }
    }

    const projectSlug =
      slug ||
      title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') +
        '-' +
        Date.now().toString(36);

    const maxDoc = await Project.findOne().sort({ order_index: -1 }).select('order_index').lean();
    const newOrderIndex = (maxDoc?.order_index || 0) + 1;
    const id = await getNextId('projects');

    const created = await Project.create({
      id,
      title,
      slug: projectSlug,
      description: description || '',
      content: content || '',
      tags: Array.isArray(tags) ? tags : JSON.parse(tags || '[]'),
      category,
      cover_image,
      github_url,
      live_url,
      github_id,
      featured: featured ? 1 : 0,
      published: published ? 1 : 0,
      order_index: newOrderIndex,
      is_demo: 0,
      metrics: typeof metrics === 'string' ? JSON.parse(metrics || '{}') : (metrics || {}),
    });

    res.status(201).json(formatProject(created.toObject()));
  } catch (err) {
    console.error('Error creating project:', err);
    res.status(500).json({ error: err.message || 'Failed to create project' });
  }
});

// PUT /api/projects/:id - ADMIN PROTECTED: Update project
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await Project.findOne({ id }).lean();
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

    const parsedTags = typeof tags === 'string' ? JSON.parse(tags || '[]') : tags;
    const parsedMetrics = typeof metrics === 'string' ? JSON.parse(metrics || '{}') : metrics;

    const updated = await Project.findOneAndUpdate(
      { id },
      {
        $set: {
          title,
          slug,
          description,
          content,
          tags: parsedTags,
          category,
          cover_image,
          github_url,
          live_url,
          github_id,
          featured: featured ? 1 : 0,
          published: published ? 1 : 0,
          order_index,
          metrics: parsedMetrics,
          updated_at: new Date(),
        }
      },
      { returnDocument: 'after' }
    ).lean();

    res.json(formatProject(updated));
  } catch (err) {
    console.error('Error updating project:', err);
    res.status(500).json({ error: 'Failed to update project' });
  }
});

// PATCH /api/projects/:id/publish - ADMIN PROTECTED: Toggle publish
router.patch('/:id/publish', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await Project.findOne({ id }).lean();
    if (!existing) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const newStatus =
      req.body.published !== undefined ? (req.body.published ? 1 : 0) : (existing.published ? 0 : 1);

    const updated = await Project.findOneAndUpdate(
      { id },
      { $set: { published: newStatus, updated_at: new Date() } },
      { returnDocument: 'after' }
    ).lean();

    res.json(formatProject(updated));
  } catch (err) {
    console.error('Error toggling publish state:', err);
    res.status(500).json({ error: 'Failed to toggle publish status' });
  }
});

// PATCH /api/projects/:id/feature - ADMIN PROTECTED: Toggle feature
router.patch('/:id/feature', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await Project.findOne({ id }).lean();
    if (!existing) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const newStatus =
      req.body.featured !== undefined ? (req.body.featured ? 1 : 0) : (existing.featured ? 0 : 1);

    const updated = await Project.findOneAndUpdate(
      { id },
      { $set: { featured: newStatus, updated_at: new Date() } },
      { returnDocument: 'after' }
    ).lean();

    res.json(formatProject(updated));
  } catch (err) {
    console.error('Error toggling feature state:', err);
    res.status(500).json({ error: 'Failed to toggle featured status' });
  }
});

// POST /api/projects/reorder - ADMIN PROTECTED: Batch reorder
router.post('/reorder', requireAuth, async (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ error: 'Items array is required' });
    }

    await Promise.all(
      items.map((item) =>
        Project.updateOne(
          { id: Number(item.id) },
          { $set: { order_index: item.order_index, updated_at: new Date() } }
        )
      )
    );

    const allRows = await Project.find().sort({ order_index: 1, id: 1 }).lean();
    res.json({ success: true, projects: allRows.map(formatProject) });
  } catch (err) {
    console.error('Error reordering projects:', err);
    res.status(500).json({ error: 'Failed to reorder projects' });
  }
});

// DELETE /api/projects/:id - ADMIN PROTECTED: Delete project
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await Project.findOne({ id }).lean();
    if (!existing) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await Project.deleteOne({ id });
    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (err) {
    console.error('Error deleting project:', err);
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

// POST /api/projects/import - ADMIN PROTECTED: Manual JSON projects import
router.post('/import', requireAuth, async (req, res) => {
  try {
    const { projects } = req.body;
    if (!Array.isArray(projects) || projects.length === 0) {
      return res.status(400).json({ error: 'Projects array is required' });
    }

    const maxDoc = await Project.findOne().sort({ order_index: -1 }).select('order_index').lean();
    let currentOrder = maxDoc?.order_index || 0;

    const imported = [];
    for (const p of projects) {
      currentOrder += 1;
      const slug =
        p.slug ||
        (p.title || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') +
          '-' +
          Date.now().toString(36);
      const id = await getNextId('projects');
      const created = await Project.create({
        id,
        title: p.title || 'Untitled Project',
        slug,
        description: p.description || '',
        content: p.content || '',
        tags: p.tags || [],
        category: p.category || 'Full-Stack',
        cover_image:
          p.cover_image ||
          'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
        github_url: p.github_url || '',
        live_url: p.live_url || '',
        github_id: p.github_id || null,
        featured: p.featured ? 1 : 0,
        published: p.published ? 1 : 0,
        order_index: currentOrder,
        is_demo: 0,
        metrics: p.metrics || { stars: p.stars || 0, status: 'Draft' },
      });
      imported.push(formatProject(created.toObject()));
    }

    res.status(201).json({ success: true, count: imported.length, projects: imported });
  } catch (err) {
    console.error('Error importing projects:', err);
    res.status(500).json({ error: err.message || 'Failed to import projects' });
  }
});

module.exports = router;
