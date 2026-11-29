const express = require('express');
const router = express.Router();
const { Project, Session, getNextId } = require('../db');
const { requireAuth } = require('../middleware/auth');
const { logActivity } = require('../utils/activityLogger');

function normalizeRepoKey(url) {
  if (!url) return '';
  return String(url)
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\.git$/, '')
    .replace(/\/+$/, '');
}

function formatProject(p) {
  if (!p) return null;
  return {
    ...p,
    tags: typeof p.tags === 'string' ? JSON.parse(p.tags || '[]') : (p.tags || []),
    metrics: typeof p.metrics === 'string' ? JSON.parse(p.metrics || '{}') : (p.metrics || {}),
    featured: Boolean(p.featured),
    published: Boolean(p.published),
    archived: Boolean(p.archived),
    is_demo: Boolean(p.is_demo)
  };
}

// GET /api/projects - Public: returns only published, non-archived projects, ordered by order_index
router.get('/', async (req, res) => {
  try {
    const rows = await Project.find({ published: 1, archived: { $ne: 1 } })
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

// GET /api/projects/duplicates - ADMIN PROTECTED: detect duplicate groups by repository URL / GitHub ID
router.get('/duplicates', requireAuth, async (req, res) => {
  try {
    const rows = await Project.find().sort({ id: 1 }).lean();
    const groupsMap = new Map();

    for (const row of rows) {
      const repoKey = normalizeRepoKey(row.github_url);
      const key = repoKey ? `repo:${repoKey}` : row.github_id ? `ghid:${row.github_id}` : null;
      if (!key) continue;
      if (!groupsMap.has(key)) groupsMap.set(key, []);
      groupsMap.get(key).push(formatProject(row));
    }

    const groups = [];
    for (const [key, items] of groupsMap.entries()) {
      if (items.length < 2) continue;
      const sorted = [...items].sort((a, b) => {
        if (a.published !== b.published) return a.published ? -1 : 1;
        if (Boolean(a.cover_image) !== Boolean(b.cover_image)) return a.cover_image ? -1 : 1;
        return a.id - b.id;
      });
      groups.push({
        key,
        repoUrl: sorted[0].github_url || '',
        title: sorted[0].title,
        recommendedId: sorted[0].id,
        count: items.length,
        items: sorted,
      });
    }

    res.json({ groups, totalDuplicates: groups.reduce((acc, g) => acc + (g.count - 1), 0) });
  } catch (err) {
    console.error('Error detecting duplicate projects:', err);
    res.status(500).json({ error: 'Failed to detect duplicate projects' });
  }
});

// POST /api/projects/bulk - ADMIN PROTECTED: authorized bulk actions
router.post('/bulk', requireAuth, async (req, res) => {
  try {
    const { ids, action, category } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: 'ids array is required' });
    }
    const numericIds = ids.map((v) => Number(v)).filter((n) => Number.isFinite(n));
    if (numericIds.length === 0) {
      return res.status(400).json({ error: 'No valid project IDs provided' });
    }

    let updatedCount = 0;
    const failed = [];

    if (action === 'publish' || action === 'unpublish') {
      const r = await Project.updateMany(
        { id: { $in: numericIds } },
        { $set: { published: action === 'publish' ? 1 : 0, archived: 0, updated_at: new Date() } }
      );
      updatedCount = r.modifiedCount || numericIds.length;
    } else if (action === 'feature' || action === 'unfeature') {
      const r = await Project.updateMany(
        { id: { $in: numericIds } },
        { $set: { featured: action === 'feature' ? 1 : 0, updated_at: new Date() } }
      );
      updatedCount = r.modifiedCount || numericIds.length;
    } else if (action === 'archive' || action === 'unarchive') {
      const setObj =
        action === 'archive'
          ? { archived: 1, published: 0, updated_at: new Date() }
          : { archived: 0, updated_at: new Date() };
      const r = await Project.updateMany({ id: { $in: numericIds } }, { $set: setObj });
      updatedCount = r.modifiedCount || numericIds.length;
    } else if (action === 'category') {
      if (!category) return res.status(400).json({ error: 'category is required' });
      const r = await Project.updateMany(
        { id: { $in: numericIds } },
        { $set: { category: String(category).trim(), updated_at: new Date() } }
      );
      updatedCount = r.modifiedCount || numericIds.length;
    } else if (action === 'delete') {
      const r = await Project.deleteMany({ id: { $in: numericIds } });
      updatedCount = r.deletedCount || 0;
    } else {
      return res.status(400).json({ error: `Unsupported bulk action: ${action}` });
    }

    await logActivity({
      action: `project.bulk_${action}`,
      entity_type: 'project',
      entity_id: numericIds.join(','),
      summary: `Bulk ${action} applied to ${updatedCount} project(s)`,
      actor: req.admin?.username || 'admin',
    });

    res.json({ success: true, updatedCount, failed });
  } catch (err) {
    console.error('Bulk project action error:', err);
    res.status(500).json({ error: 'Failed to execute bulk action' });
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
