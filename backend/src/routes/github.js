const express = require('express');
const router = express.Router();
const db = require('../db');
const { requireAuth } = require('../middleware/auth');

// GET /api/github/repos/:username - ADMIN PROTECTED: Fetch repositories from GitHub API with pagination & error handling
router.get('/repos/:username', requireAuth, async (req, res) => {
  try {
    const { username } = req.params;
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.per_page) || 50;

    if (!username) {
      return res.status(400).json({ error: 'GitHub username is required' });
    }

    const apiUrl = `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=${perPage}&page=${page}`;
    const response = await fetch(apiUrl, {
      headers: {
        'User-Agent': 'Mirai-Portfolio-Admin',
        'Accept': 'application/vnd.github.v3+json'
      }
    });

    // Handle rate limits and errors
    if (!response.ok) {
      const remaining = response.headers.get('x-ratelimit-remaining');
      const resetTime = response.headers.get('x-ratelimit-reset');

      if (response.status === 403 && remaining === '0') {
        const resetDate = resetTime ? new Date(parseInt(resetTime) * 1000).toLocaleTimeString() : 'shortly';
        return res.status(429).json({
          error: `GitHub API rate limit exceeded. Limit resets at ${resetDate}.`,
          rateLimited: true,
          resetTime
        });
      }

      if (response.status === 404) {
        return res.status(404).json({ error: `GitHub user "${username}" was not found.` });
      }

      const errText = await response.text();
      return res.status(response.status).json({
        error: `GitHub API error: ${response.statusText}`,
        details: errText
      });
    }

    const repos = await response.json();

    // Query existing github_ids in projects table to flag duplicates
    const existingGithubIds = new Set(
      db.prepare('SELECT github_id FROM projects WHERE github_id IS NOT NULL').all().map(r => r.github_id)
    );

    const formattedRepos = repos.map(repo => ({
      github_id: repo.id,
      name: repo.name,
      full_name: repo.full_name,
      title: repo.name.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      description: repo.description || 'Open-source software project engineered with clean architecture.',
      html_url: repo.html_url,
      homepage: repo.homepage || '',
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language || 'TypeScript',
      topics: repo.topics || (repo.language ? [repo.language] : []),
      updated_at: repo.updated_at,
      is_fork: repo.fork,
      is_archived: repo.archived,
      already_imported: existingGithubIds.has(repo.id)
    }));

    res.json(formattedRepos);
  } catch (err) {
    console.error('Error fetching GitHub repos:', err);
    res.status(500).json({ error: err.message || 'Failed to fetch repositories from GitHub' });
  }
});

// GET /api/github/multi-repos - ADMIN PROTECTED: Fetch repositories from multiple accounts (e.g. harshkoli1255 & harshkolicool)
router.get('/multi-repos', requireAuth, async (req, res) => {
  try {
    const rawUsernames = req.query.usernames || 'harshkoli1255,harshkolicool';
    const usernames = rawUsernames.split(',').map(u => u.trim()).filter(Boolean);

    if (usernames.length === 0) {
      return res.status(400).json({ error: 'At least one username is required' });
    }

    const existingGithubIds = new Set(
      db.prepare('SELECT github_id FROM projects WHERE github_id IS NOT NULL').all().map(r => r.github_id)
    );

    const allRepos = [];
    const seenRepoIds = new Set();

    for (const username of usernames) {
      try {
        const apiUrl = `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`;
        const response = await fetch(apiUrl, {
          headers: {
            'User-Agent': 'Mirai-Portfolio-Admin',
            'Accept': 'application/vnd.github.v3+json'
          }
        });

        if (response.ok) {
          const repos = await response.json();
          for (const repo of repos) {
            if (!seenRepoIds.has(repo.id)) {
              seenRepoIds.add(repo.id);
              allRepos.push({
                github_id: repo.id,
                account_owner: username,
                name: repo.name,
                full_name: repo.full_name,
                title: repo.name.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                description: repo.description || 'Open-source software project engineered with clean architecture.',
                html_url: repo.html_url,
                homepage: repo.homepage || '',
                stars: repo.stargazers_count,
                forks: repo.forks_count,
                language: repo.language || 'TypeScript',
                topics: repo.topics || (repo.language ? [repo.language] : []),
                updated_at: repo.updated_at,
                is_fork: repo.fork,
                is_archived: repo.archived,
                already_imported: existingGithubIds.has(repo.id)
              });
            }
          }
        }
      } catch (err) {
        console.warn(`Failed to fetch repos for ${username}:`, err.message);
      }
    }

    // Sort by updated_at desc
    allRepos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

    res.json(allRepos);
  } catch (err) {
    console.error('Error fetching multi GitHub repos:', err);
    res.status(500).json({ error: err.message || 'Failed to fetch repositories from GitHub' });
  }
});

// POST /api/github/import - ADMIN PROTECTED: Batch import selected GitHub repos into projects database
router.post('/import', requireAuth, (req, res) => {
  try {
    const { repos, publishImmediately = false } = req.body;
    if (!Array.isArray(repos) || repos.length === 0) {
      return res.status(400).json({ error: 'Repos array is required' });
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
    const skipped = [];

    const curatedImages = [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80'
    ];

    for (let i = 0; i < repos.length; i++) {
      const repo = repos[i];

      // DUPLICATE SAFEGUARD: Check if github_id already exists in projects
      if (repo.github_id) {
        const existing = db.prepare('SELECT id, title FROM projects WHERE github_id = ?').get(repo.github_id);
        if (existing) {
          skipped.push({ name: repo.name, reason: `Already imported as "${existing.title}" (ID: ${existing.id})` });
          continue;
        }
      }

      const baseSlug = (repo.name || repo.title || 'repo').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const uniqueSlug = `${baseSlug}-${Date.now().toString(36)}-${i}`;

      currentOrder += 1;
      const tags = Array.isArray(repo.topics) && repo.topics.length > 0
        ? repo.topics
        : [repo.language || 'WebDev', 'Open Source'];

      const category = repo.language === 'Rust' || repo.language === 'Go' || repo.language === 'C++'
        ? 'Backend & Systems'
        : repo.language === 'Python'
        ? 'AI & Systems'
        : 'Full-Stack';

      const cover_image = repo.cover_image || curatedImages[i % curatedImages.length];

      try {
        const result = insertStmt.run(
          repo.title || repo.name,
          uniqueSlug,
          repo.description || 'Engineered with modern architecture and performance-first design.',
          `### ${repo.title || repo.name}\n${repo.description || ''}\n\n- **Repository**: [${repo.full_name || repo.name}](${repo.html_url})\n- **Primary Language**: ${repo.language || 'Modern Stack'}\n- **Stars**: ${repo.stars || 0}\n\n*Imported directly from GitHub via Admin Dashboard.*`,
          JSON.stringify(tags),
          category,
          cover_image,
          repo.html_url || '',
          repo.homepage || '',
          repo.github_id || null,
          0, // featured default
          publishImmediately ? 1 : 0, // REQUIREMENT: Remain draft by default unless explicitly toggled
          currentOrder,
          JSON.stringify({
            stars: repo.stars || 0,
            forks: repo.forks || 0,
            status: 'Draft',
            language: repo.language || 'TypeScript'
          })
        );

        const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(result.lastInsertRowid);
        imported.push({
          ...row,
          tags: JSON.parse(row.tags || '[]'),
          metrics: JSON.parse(row.metrics || '{}'),
          featured: Boolean(row.featured),
          published: Boolean(row.published)
        });
      } catch (err) {
        skipped.push({ name: repo.name, reason: err.message });
      }
    }

    res.status(201).json({
      success: true,
      importedCount: imported.length,
      skippedCount: skipped.length,
      imported,
      skipped
    });
  } catch (err) {
    console.error('Error importing GitHub repos:', err);
    res.status(500).json({ error: err.message || 'Failed to import GitHub repositories' });
  }
});

// POST /api/github/refresh/:id - Refresh only external metrics (stars, forks) WITHOUT overwriting manual customizations
router.post('/refresh/:id', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    const project = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
    if (!project) return res.status(404).json({ error: 'Project not found' });

    if (!project.github_url) {
      return res.status(400).json({ error: 'Project has no associated GitHub URL' });
    }

    // Extract owner/repo from github_url
    const match = project.github_url.match(/github\.com\/([^/]+)\/([^/]+)/);
    if (!match) return res.status(400).json({ error: 'Invalid GitHub URL format' });

    const owner = match[1];
    const repo = match[2].replace(/\.git$/, '');

    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: {
        'User-Agent': 'Mirai-Portfolio-Admin',
        'Accept': 'application/vnd.github.v3+json'
      }
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: `GitHub API error: ${response.statusText}` });
    }

    const data = await response.json();
    const existingMetrics = JSON.parse(project.metrics || '{}');
    const updatedMetrics = {
      ...existingMetrics,
      stars: data.stargazers_count,
      forks: data.forks_count,
      open_issues: data.open_issues_count
    };

    // Update ONLY metrics and github_id, preserving all manual titles, descriptions, content, tags, images!
    db.prepare(`
      UPDATE projects 
      SET metrics = ?, github_id = COALESCE(github_id, ?), updated_at = CURRENT_TIMESTAMP 
      WHERE id = ?
    `).run(JSON.stringify(updatedMetrics), data.id, id);

    const updated = db.prepare('SELECT * FROM projects WHERE id = ?').get(id);
    res.json({
      success: true,
      message: 'GitHub telemetry refreshed without altering customized content',
      project: {
        ...updated,
        tags: JSON.parse(updated.tags || '[]'),
        metrics: JSON.parse(updated.metrics || '{}'),
        featured: Boolean(updated.featured),
        published: Boolean(updated.published)
      }
    });
  } catch (err) {
    console.error('Refresh repo error:', err);
    res.status(500).json({ error: 'Failed to refresh repo telemetry' });
  }
});

module.exports = router;
