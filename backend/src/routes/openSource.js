const express = require('express');
const router = express.Router();
const db = require('../db');
const { requireAuth } = require('../middleware/auth');
const { getDynamicContributions } = require('../services/githubContributionService');

function formatContribution(c) {
  if (!c) return null;
  return {
    ...c,
    featured: Boolean(c.featured),
    published: Boolean(c.published),
    is_demo: Boolean(c.is_demo)
  };
}

// GET /api/open-source - Public: returns live cached GitHub contributions with DB fallback
router.get('/', async (req, res) => {
  try {
    const forceRefresh = req.query.refresh === 'true';
    const live = await getDynamicContributions({ forceRefresh });
    return res.json(live);
  } catch (githubErr) {
    try {
      const rows = db.prepare(`
        SELECT * FROM open_source_contributions 
        WHERE published = 1 
        ORDER BY order_index ASC, id DESC
      `).all();

      const totalPublished = rows.length;
      const uniqueOrgs = new Set(rows.map(r => r.org.toLowerCase())).size;
      const mergedCount = rows.filter(r => r.status.toLowerCase() === 'merged').length;
      const mergeRate = totalPublished > 0 ? Math.round((mergedCount / totalPublished) * 100) : 100;

      return res.json({
        contributions: rows.map(formatContribution),
        stats: {
          totalContributions: totalPublished,
          uniqueOrganizations: uniqueOrgs,
          mergedCount,
          mergeRate
        },
        lastUpdated: null,
        isStale: true,
        source: 'database-fallback',
        warning: githubErr.message
      });
    } catch (err) {
      console.error('Error fetching public open source:', err);
      res.status(500).json({ error: 'Failed to fetch open source contributions' });
    }
  }
});

// GET /api/open-source/all - Admin: returns all contributions (published and drafts)
router.get('/all', requireAuth, (req, res) => {
  try {
    const rows = db.prepare(`
      SELECT * FROM open_source_contributions 
      ORDER BY order_index ASC, id DESC
    `).all();
    res.json(rows.map(formatContribution));
  } catch (err) {
    console.error('Error fetching all open source contributions:', err);
    res.status(500).json({ error: 'Failed to fetch contributions' });
  }
});

// GET /api/open-source/github-prs/:username - Admin: fetch PRs from GitHub Search API
router.get('/github-prs/:username', requireAuth, async (req, res) => {
  try {
    const { username } = req.params;
    if (!username) {
      return res.status(400).json({ error: 'GitHub username is required' });
    }

    const usernames = username.split(',').map(u => u.trim()).filter(Boolean);
    const existingPrIds = new Set(
      db.prepare('SELECT github_pr_id FROM open_source_contributions WHERE github_pr_id IS NOT NULL').all().map(r => r.github_pr_id)
    );

    const allItems = [];
    const seenIds = new Set();

    for (const user of usernames) {
      try {
        const query = `author:${encodeURIComponent(user)}+type:pr`;
        const response = await fetch(`https://api.github.com/search/issues?q=${query}&sort=created&order=desc&per_page=40`, {
          headers: {
            'User-Agent': 'Mirai-Portfolio-Admin',
            'Accept': 'application/vnd.github.v3+json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          for (const item of (data.items || [])) {
            if (!seenIds.has(item.id)) {
              seenIds.add(item.id);
              allItems.push(item);
            }
          }
        }
      } catch (e) {
        console.warn(`Failed searching PRs for ${user}:`, e.message);
      }
    }

    const formattedPrs = allItems.map(item => {
      // Extract owner and repo from html_url e.g. https://github.com/facebook/react/pull/1234
      const parts = item.html_url.split('/');
      const org = parts[3] || 'organization';
      const repo = parts[4] || 'repository';

      let status = 'open';
      if (item.pull_request?.merged_at) {
        status = 'merged';
      } else if (item.state === 'closed') {
        status = 'closed';
      } else if (item.draft) {
        status = 'draft';
      }

      return {
        github_pr_id: item.id,
        title: item.title,
        org,
        repo,
        pr_number: item.number,
        pr_url: item.html_url,
        issue_url: '',
        date: (item.created_at || '').substring(0, 10),
        status,
        description: item.body ? item.body.slice(0, 200).replace(/\r?\n/g, ' ') : '',
        already_imported: existingPrIds.has(item.id)
      };
    });

    res.json(formattedPrs);
  } catch (err) {
    console.error('Error fetching GitHub PRs:', err);
    res.status(500).json({ error: err.message || 'Failed to fetch pull requests from GitHub' });
  }
});

// POST /api/open-source/import - Admin: batch import selected PRs
router.post('/import', requireAuth, (req, res) => {
  try {
    const { prs, publishImmediately = false } = req.body;
    if (!Array.isArray(prs) || prs.length === 0) {
      return res.status(400).json({ error: 'Pull requests array required' });
    }

    const maxOrder = db.prepare('SELECT COALESCE(MAX(order_index), 0) as max_order FROM open_source_contributions').get();
    let currentOrder = maxOrder.max_order || 0;

    const insertStmt = db.prepare(`
      INSERT INTO open_source_contributions (
        github_pr_id, title, org, repo, pr_number, pr_url, issue_url,
        language, description, date, status, featured, published, order_index, is_demo
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
    `);

    const imported = [];
    const skipped = [];

    for (const pr of prs) {
      if (pr.github_pr_id) {
        const existing = db.prepare('SELECT id FROM open_source_contributions WHERE github_pr_id = ?').get(pr.github_pr_id);
        if (existing) {
          skipped.push({ pr_number: pr.pr_number, reason: 'Duplicate (Already imported)' });
          continue;
        }
      }

      currentOrder += 1;
      try {
        const result = insertStmt.run(
          pr.github_pr_id || null,
          pr.title || `PR #${pr.pr_number}`,
          pr.org || 'OpenSource',
          pr.repo || 'Project',
          pr.pr_number || 1,
          pr.pr_url || '',
          pr.issue_url || '',
          pr.language || 'TypeScript',
          pr.description || '',
          pr.date || new Date().toISOString().substring(0, 10),
          pr.status || 'merged',
          0, // featured default
          publishImmediately ? 1 : 0, // published
          currentOrder
        );
        imported.push(db.prepare('SELECT * FROM open_source_contributions WHERE id = ?').get(result.lastInsertRowid));
      } catch (e) {
        skipped.push({ pr_number: pr.pr_number, reason: e.message });
      }
    }

    res.status(201).json({
      success: true,
      importedCount: imported.length,
      skippedCount: skipped.length,
      imported: imported.map(formatContribution),
      skipped
    });
  } catch (err) {
    console.error('Import PRs error:', err);
    res.status(500).json({ error: 'Failed to import contributions' });
  }
});

// POST /api/open-source - Admin: create manual contribution
router.post('/', requireAuth, (req, res) => {
  try {
    const {
      title, org, repo, pr_number, pr_url, issue_url, language, description,
      date, status = 'merged', featured = 0, published = 0
    } = req.body;

    if (!title || !org || !repo || !pr_url) {
      return res.status(400).json({ error: 'Title, organization, repo, and PR URL are required' });
    }

    const maxOrder = db.prepare('SELECT COALESCE(MAX(order_index), 0) as max_order FROM open_source_contributions').get();
    const orderIndex = (maxOrder.max_order || 0) + 1;

    const result = db.prepare(`
      INSERT INTO open_source_contributions (
        title, org, repo, pr_number, pr_url, issue_url, language, description,
        date, status, featured, published, order_index, is_demo
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
    `).run(
      title, org, repo, pr_number || 1, pr_url, issue_url || '',
      language || 'TypeScript', description || '',
      date || new Date().toISOString().substring(0, 10),
      status, featured ? 1 : 0, published ? 1 : 0, orderIndex
    );

    const created = db.prepare('SELECT * FROM open_source_contributions WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(formatContribution(created));
  } catch (err) {
    console.error('Create contribution error:', err);
    res.status(500).json({ error: 'Failed to create contribution' });
  }
});

// PUT /api/open-source/:id - Admin: update contribution
router.put('/:id', requireAuth, (req, res) => {
  try {
    const id = req.params.id;
    const existing = db.prepare('SELECT * FROM open_source_contributions WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Contribution not found' });

    const {
      title = existing.title,
      org = existing.org,
      repo = existing.repo,
      pr_number = existing.pr_number,
      pr_url = existing.pr_url,
      issue_url = existing.issue_url,
      language = existing.language,
      description = existing.description,
      date = existing.date,
      status = existing.status,
      featured = existing.featured,
      published = existing.published,
      order_index = existing.order_index
    } = req.body;

    db.prepare(`
      UPDATE open_source_contributions
      SET title = ?, org = ?, repo = ?, pr_number = ?, pr_url = ?, issue_url = ?,
          language = ?, description = ?, date = ?, status = ?, featured = ?, published = ?, order_index = ?
      WHERE id = ?
    `).run(
      title, org, repo, pr_number, pr_url, issue_url, language, description,
      date, status, featured ? 1 : 0, published ? 1 : 0, order_index, id
    );

    const updated = db.prepare('SELECT * FROM open_source_contributions WHERE id = ?').get(id);
    res.json(formatContribution(updated));
  } catch (err) {
    console.error('Update contribution error:', err);
    res.status(500).json({ error: 'Failed to update contribution' });
  }
});

// PATCH /api/open-source/:id/publish - Admin: toggle publish
router.patch('/:id/publish', requireAuth, (req, res) => {
  try {
    const id = req.params.id;
    const existing = db.prepare('SELECT published FROM open_source_contributions WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Contribution not found' });

    const newPub = req.body.published !== undefined ? (req.body.published ? 1 : 0) : (existing.published ? 0 : 1);
    db.prepare('UPDATE open_source_contributions SET published = ? WHERE id = ?').run(newPub, id);

    const updated = db.prepare('SELECT * FROM open_source_contributions WHERE id = ?').get(id);
    res.json(formatContribution(updated));
  } catch (err) {
    res.status(500).json({ error: 'Failed to toggle publish status' });
  }
});

// PATCH /api/open-source/:id/feature - Admin: toggle feature
router.patch('/:id/feature', requireAuth, (req, res) => {
  try {
    const id = req.params.id;
    const existing = db.prepare('SELECT featured FROM open_source_contributions WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Contribution not found' });

    const newFeat = req.body.featured !== undefined ? (req.body.featured ? 1 : 0) : (existing.featured ? 0 : 1);
    db.prepare('UPDATE open_source_contributions SET featured = ? WHERE id = ?').run(newFeat, id);

    const updated = db.prepare('SELECT * FROM open_source_contributions WHERE id = ?').get(id);
    res.json(formatContribution(updated));
  } catch (err) {
    res.status(500).json({ error: 'Failed to toggle featured status' });
  }
});

// POST /api/open-source/reorder - Admin: batch reorder
router.post('/reorder', requireAuth, (req, res) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items)) return res.status(400).json({ error: 'Items array required' });

    const stmt = db.prepare('UPDATE open_source_contributions SET order_index = ? WHERE id = ?');
    for (const item of items) {
      stmt.run(item.order_index, item.id);
    }

    const rows = db.prepare('SELECT * FROM open_source_contributions ORDER BY order_index ASC').all();
    res.json({ success: true, contributions: rows.map(formatContribution) });
  } catch (err) {
    res.status(500).json({ error: 'Failed to reorder contributions' });
  }
});

// DELETE /api/open-source/:id - Admin: delete
router.delete('/:id', requireAuth, (req, res) => {
  try {
    const id = req.params.id;
    db.prepare('DELETE FROM open_source_contributions WHERE id = ?').run(id);
    res.json({ success: true, message: 'Contribution deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete contribution' });
  }
});

module.exports = router;
