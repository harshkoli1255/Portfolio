const API_BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api`
  : '/api';

// In-memory cache for API reads with 60-second TTL
const cache = new Map();
const CACHE_TTL_MS = 60 * 1000;

async function fetchWithCache(url, options = {}, ttl = CACHE_TTL_MS) {
  const now = Date.now();
  const cached = cache.get(url);
  if (cached && now - cached.timestamp < ttl) {
    return cached.data;
  }

  const res = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(12000),
  });

  if (!res.ok) {
    throw new Error(`API request failed with status ${res.status}`);
  }

  const data = await res.json();
  cache.set(url, { data, timestamp: now });
  return data;
}

export function clearApiCache() {
  cache.clear();
}

export async function getPublishedProjects(force = false) {
  if (force) cache.delete(`${API_BASE}/projects?published_only=true`);
  return fetchWithCache(`${API_BASE}/projects?published_only=true`);
}

export async function getProfileData(force = false) {
  if (force) cache.delete(`${API_BASE}/profile`);
  return fetchWithCache(`${API_BASE}/profile`);
}

export async function getOpenSourceData(force = false) {
  if (force) cache.delete(`${API_BASE}/open-source`);
  return fetchWithCache(`${API_BASE}/open-source`);
}

export async function getPublicContent(force = false) {
  if (force) cache.delete(`${API_BASE}/content/public`);
  return fetchWithCache(`${API_BASE}/content/public`);
}

export async function postContactMessage(payload) {
  const res = await fetch(`${API_BASE}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to send message');
  }
  return data;
}
