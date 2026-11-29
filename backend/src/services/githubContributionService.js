const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const GITHUB_USER = 'harshkoli1255';

let cachedPayload = null;
let cachedAt = 0;

function extractComponentTag(title = '') {
  const bracket = title.match(/^\[([^\]]+)\]/);
  if (bracket) return bracket[1];
  const parens = title.match(/^[a-z]+\(([^)]+)\):/i);
  if (parens) return parens[1];
  return 'Core / SDK';
}

function buildSummary(item, repo) {
  const comp = extractComponentTag(item.title || '');
  return `Authored PR #${item.number} in ${repo} (${comp}).`;
}

function mapGitHubItem(item) {
  const repo = item.repository_url
    ? item.repository_url.replace('https://api.github.com/repos/', '')
    : 'unknown/unknown';
  const [org, repoName] = repo.split('/');
  const mergedAt = item.pull_request?.merged_at || null;

  let status = 'open';
  if (mergedAt) {
    status = 'merged';
  } else if (item.state === 'closed') {
    status = 'closed';
  } else if (item.draft) {
    status = 'draft';
  }

  return {
    id: `gh-${item.id}`,
    github_pr_id: item.id,
    pr_number: item.number,
    org: org || 'open-telemetry',
    repo,
    repo_name: repoName || repo,
    title: item.title,
    summary: buildSummary(item, repo),
    component: extractComponentTag(item.title || ''),
    status,
    draft: Boolean(item.draft),
    pr_url: item.html_url,
    created_at: item.created_at,
    updated_at: item.updated_at,
    merged_at: mergedAt,
    closed_at: item.closed_at,
    labels: Array.isArray(item.labels) ? item.labels.map((l) => l.name) : [],
    author: item.user?.login || GITHUB_USER,
    published: true,
  };
}

async function fetchGitHubPRPage(page = 1) {
  const headers = {
    'User-Agent': 'TinyTechTown-Portfolio',
    Accept: 'application/vnd.github+json',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const q = encodeURIComponent(`author:${GITHUB_USER} is:pr`);
  const url = `https://api.github.com/search/issues?q=${q}&sort=updated&order=desc&per_page=100&page=${page}`;
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(10000) });
  if (!res.ok) {
    throw new Error(`GitHub API responded with ${res.status}`);
  }
  return res.json();
}

function computeStats(contributions) {
  const mergedCount = contributions.filter((c) => c.status === 'merged').length;
  const openCount = contributions.filter((c) => c.status === 'open').length;
  const draftCount = contributions.filter((c) => c.status === 'draft').length;
  const closedCount = contributions.filter((c) => c.status === 'closed').length;
  const uniqueOrganizations = new Set(contributions.map((c) => c.org.toLowerCase())).size;

  const collectorRows = contributions.filter(
    (c) => c.repo.toLowerCase() === 'open-telemetry/opentelemetry-collector-contrib'
  );

  return {
    totalContributions: contributions.length,
    mergedCount,
    openCount: openCount + draftCount,
    draftCount,
    closedCount,
    uniqueOrganizations,
    mergeRate:
      contributions.length > 0
        ? Math.round((mergedCount / contributions.length) * 100)
        : 0,
    collectorContrib: {
      repo: 'open-telemetry/opentelemetry-collector-contrib',
      url: 'https://github.com/open-telemetry/opentelemetry-collector-contrib',
      total: collectorRows.length,
      merged: collectorRows.filter((c) => c.status === 'merged').length,
      open: collectorRows.filter((c) => c.status === 'open' || c.status === 'draft').length,
      closed: collectorRows.filter((c) => c.status === 'closed').length,
    },
  };
}

async function getDynamicContributions({ forceRefresh = false } = {}) {
  const now = Date.now();
  if (!forceRefresh && cachedPayload && now - cachedAt < CACHE_TTL_MS) {
    return { ...cachedPayload, cached: true };
  }

  try {
    const first = await fetchGitHubPRPage(1);
    let items = Array.isArray(first.items) ? [...first.items] : [];
    const total = Math.min(first.total_count || items.length, 300);

    let page = 2;
    while (items.length < total && page <= 3) {
      const next = await fetchGitHubPRPage(page);
      if (!Array.isArray(next.items) || next.items.length === 0) break;
      items.push(...next.items);
      page += 1;
    }

    // Deduplicate by repo + pr_number and exclude self-fork test PRs
    const seen = new Set();
    const contributions = [];
    for (const raw of items) {
      const mapped = mapGitHubItem(raw);
      if (mapped.repo.toLowerCase().startsWith(`${GITHUB_USER.toLowerCase()}/`)) {
        continue;
      }
      const key = `${mapped.repo.toLowerCase()}#${mapped.pr_number}`;
      if (seen.has(key)) continue;
      seen.add(key);
      contributions.push(mapped);
    }

    const payload = {
      contributions,
      stats: computeStats(contributions),
      lastUpdated: new Date(now).toISOString(),
      isStale: false,
      source: 'github',
    };

    cachedPayload = payload;
    cachedAt = now;
    return { ...payload, cached: false };
  } catch (err) {
    if (cachedPayload) {
      return { ...cachedPayload, isStale: true, cached: true, error: err.message };
    }
    throw err;
  }
}

module.exports = {
  getDynamicContributions,
};
