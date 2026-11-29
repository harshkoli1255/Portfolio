/**
 * Normalizes the flat or nested skills payload from /api/content/public or /api/profile
 * into unique, ordered category groups without repeating headings or rendering empty cards.
 */
export function normalizeSkills(rawSkills) {
  if (!Array.isArray(rawSkills) || rawSkills.length === 0) {
    return [];
  }

  const categoryMap = new Map();

  for (const entry of rawSkills) {
    if (!entry || typeof entry !== 'object') continue;

    // Support pre-grouped { category, items: [...] } if ever returned
    if (Array.isArray(entry.items)) {
      const cat = (entry.category || entry.title || '').trim() || 'Other';
      const validItems = entry.items.filter((i) => i && (typeof i === 'string' || i.name));
      if (validItems.length === 0) continue;

      if (!categoryMap.has(cat)) {
        categoryMap.set(cat, { category: cat, items: [], seen: new Set() });
      }
      const bucket = categoryMap.get(cat);
      for (const item of validItems) {
        const name = typeof item === 'string' ? item.trim() : String(item.name || '').trim();
        if (!name) continue;
        const key = name.toLowerCase();
        if (bucket.seen.has(key)) continue;
        bucket.seen.add(key);
        bucket.items.push({
          id: (typeof item === 'object' && item.id) || `${cat}:${key}`,
          name,
          icon: typeof item === 'object' ? item.icon || null : null,
          order_index: typeof item === 'object' ? item.order_index ?? 999 : 999,
        });
      }
      continue;
    }

    // Standard flat skill row from backend: { id, category, name, icon, order_index }
    const skillName = typeof entry.name === 'string' ? entry.name.trim() : '';
    if (!skillName) continue;

    const categoryName =
      typeof entry.category === 'string' && entry.category.trim()
        ? entry.category.trim()
        : 'Other';

    if (!categoryMap.has(categoryName)) {
      categoryMap.set(categoryName, {
        category: categoryName,
        items: [],
        seen: new Set(),
      });
    }

    const bucket = categoryMap.get(categoryName);
    const dedupKey = entry.id != null ? `id:${entry.id}` : `name:${skillName.toLowerCase()}`;
    const nameKey = `name:${skillName.toLowerCase()}`;
    if (bucket.seen.has(dedupKey) || bucket.seen.has(nameKey)) continue;

    bucket.seen.add(dedupKey);
    bucket.seen.add(nameKey);
    bucket.items.push({
      id: entry.id ?? `${categoryName}:${skillName}`,
      name: skillName,
      icon: entry.icon || null,
      order_index: typeof entry.order_index === 'number' ? entry.order_index : 999,
    });
  }

  const result = [];
  for (const bucket of categoryMap.values()) {
    if (bucket.items.length === 0) continue;
    bucket.items.sort((a, b) => a.order_index - b.order_index);
    result.push({
      category: bucket.category,
      items: bucket.items,
    });
  }

  return result;
}

export function normalizeProjectList(projects) {
  if (!Array.isArray(projects)) return [];
  return projects.map((p) => {
    if (!p || typeof p !== 'object') return p;
    const gh = String(p.github_url || '').toLowerCase();
    const isJio = gh.includes('harshkoli1255/jiofibercli');
    const isGlorax = gh.includes('harshfi/app');

    let cover_image = p.cover_image || '';
    let title = p.title || '';
    let description = p.description || '';
    let metrics = p.metrics && typeof p.metrics === 'object' ? { ...p.metrics } : {};

    if (isJio && !cover_image) {
      cover_image = '/projects/jiofibercli.webp';
      metrics.preview_type = metrics.preview_type || 'visualization';
    }

    if (isGlorax) {
      if (!title || title.trim().toUpperCase() === 'APP') {
        title = 'GLORAX — Logistics Operations';
      }
      if (!cover_image) {
        cover_image = '/projects/glorax-logistics.webp';
        metrics.preview_type = metrics.preview_type || 'visualization';
      }
      if (!description || /hosted under harshfi\/APP/i.test(description)) {
        description =
          'A logistics operations platform designed for shipment monitoring, route visualization, vehicle tracking and journey management through an organized operations dashboard.';
      }
    }

    return {
      ...p,
      title,
      description,
      cover_image,
      metrics,
    };
  });
}

export function normalizeProjectCategory(project) {
  const raw = project?.category;
  if (typeof raw === 'string' && raw.trim()) {
    return raw.trim();
  }
  return 'Uncategorized';
}

export function deriveProjectCategories(projects) {
  if (!Array.isArray(projects) || projects.length === 0) {
    return ['All'];
  }
  const seen = new Set(['All']);
  for (const p of projects) {
    seen.add(normalizeProjectCategory(p));
  }
  return Array.from(seen);
}

export function normalizeOpenSource(rawData) {
  const list = Array.isArray(rawData)
    ? rawData
    : Array.isArray(rawData?.contributions)
      ? rawData.contributions
      : Array.isArray(rawData?.items)
        ? rawData.items
        : [];

  return list
    .filter((item) => item && item.title)
    .map((item) => {
      const rawStatus = String(item.status || 'open').toLowerCase().trim();
      const status =
        rawStatus === 'merged' ||
        rawStatus === 'closed' ||
        rawStatus === 'draft' ||
        rawStatus === 'open'
          ? rawStatus
          : 'open';
      return {
        id: item.id ?? `${item.repo}-${item.pr_number || item.title}`,
        title: item.title,
        org: item.org || item.organization || '',
        repo: item.repo || '',
        prNumber: item.pr_number ?? null,
        prUrl: item.pr_url || item.url || '',
        language: item.language || '',
        component: item.component || '',
        description: item.summary || item.description || '',
        date: item.merged_at || item.updated_at || item.created_at || item.date || '',
        mergedAt: item.merged_at || null,
        updatedAt: item.updated_at || null,
        createdAt: item.created_at || null,
        status,
      };
    });
}

export function normalizeBlogs(rawContent) {
  if (!rawContent || !Array.isArray(rawContent.blogs)) {
    return [];
  }
  return rawContent.blogs.filter((b) => b && b.title && b.published !== false);
}

const UNSUPPORTED_COMPANIES = new Set([
  'mirai synthesis labs',
  'vanguard dynamics',
  'hyperion interactive',
]);

const UNSUPPORTED_ROLES = new Set([
  'principal creative technologist',
  'staff full-stack architect',
  'senior ui & systems engineer',
]);

export function filterVerifiedExperiences(rawExperiences) {
  if (!Array.isArray(rawExperiences)) return [];
  return rawExperiences.filter((exp) => {
    if (!exp || exp.is_demo) return false;
    const role = String(exp.role || exp.title || '').trim().toLowerCase();
    const company = String(exp.company || '').trim().toLowerCase();
    if (!role && !company) return false;
    if (/^\[sample\]/i.test(role)) return false;
    if (UNSUPPORTED_COMPANIES.has(company) || UNSUPPORTED_ROLES.has(role)) return false;
    return true;
  });
}

export function filterVerifiedEducation(rawEducation) {
  if (!Array.isArray(rawEducation)) return [];
  return rawEducation.filter((edu) => {
    if (!edu || edu.is_demo) return false;
    const inst = String(edu.institution || '').trim().toLowerCase();
    const deg = String(edu.degree || edu.title || '').trim().toLowerCase();
    if (!inst && !deg) return false;
    if (/^\[sample\]/i.test(deg)) return false;
    if (inst === 'institute of technology') return false;
    return true;
  });
}

export function sanitizePublicProfile(rawProfile) {
  if (!rawProfile || typeof rawProfile !== 'object') {
    return {
      name: 'Harsh Koli',
      title: 'Developer & Open Source Contributor',
      github: 'https://github.com/harshkoli1255',
      linkedin: 'https://www.linkedin.com/in/koliharsh/',
      email: 'harshkoli1255@gmail.com',
      location: '',
      tagline: '',
      avatar_url: '',
      resume_url: '/Harsh_Koli_Resume.pdf',
    };
  }
  const avatar = String(rawProfile.avatar_url || '');
  const isStockAvatar = avatar.includes('photo-1534528741775-53994a69daeb');
  const location = String(rawProfile.location || '').trim();
  const tagline = String(rawProfile.tagline || '').trim();
  const rawLinkedin = String(rawProfile.linkedin || '').trim();

  const rawEmail = String(rawProfile.email || '').trim();
  const isObsoleteEmail = !rawEmail || rawEmail === 'harsh@mirai.dev' || rawEmail === 'contact@example.dev';

  return {
    ...rawProfile,
    name: rawProfile.name || 'Harsh Koli',
    title: rawProfile.title || 'Developer & Open Source Contributor',
    email: isObsoleteEmail ? 'harshkoli1255@gmail.com' : rawEmail,
    linkedin:
      !rawLinkedin || /linkedin\.com\/in\/harshkoli\/?$/i.test(rawLinkedin)
        ? 'https://www.linkedin.com/in/koliharsh/'
        : rawLinkedin,
    tagline: tagline === 'Principal Engineer & Systems Architect' ? '' : tagline,
    location: location === 'San Francisco & Mumbai' || location === 'Global Remote' ? '' : location,
    avatar_url: isStockAvatar ? '' : avatar,
    resume_url: String(rawProfile.resume_url || '').trim() || '/Harsh_Koli_Resume.pdf',
  };
}
