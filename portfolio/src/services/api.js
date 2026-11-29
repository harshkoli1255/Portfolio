const API_BASE = '/api';
const readOptions = () => ({ signal: AbortSignal.timeout(12000), cache: 'no-store' });

export async function getPublishedProjects() {
  const res = await fetch(`${API_BASE}/projects?published_only=true`, readOptions());
  if (!res.ok) throw new Error('Failed to fetch projects');
  return res.json();
}

export async function getProfileData() {
  const res = await fetch(`${API_BASE}/profile`, readOptions());
  if (!res.ok) throw new Error('Failed to fetch profile');
  return res.json();
}

export async function getOpenSourceData() {
  const res = await fetch(`${API_BASE}/open-source`, readOptions());
  if (!res.ok) throw new Error('Failed to fetch open source contributions');
  return res.json();
}

export async function getPublicContent() {
  const res = await fetch(`${API_BASE}/content/public`, readOptions());
  if (!res.ok) throw new Error('Failed to fetch public curriculum content');
  return res.json();
}

export async function postContactMessage(payload) {
  const res = await fetch(`${API_BASE}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to send message');
  }
  return data;
}
