const API_BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api`
  : '/api';

// Helper for authenticated requests with credentials (cookies) and token fallback
async function fetchWithAuth(url, options = {}) {
  const token = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('mirai_admin_token') : null;
  const authHeaders = token ? { 'Authorization': `Bearer ${token}` } : {};

  const defaultOptions = {
    credentials: 'include', // Ensures mirai_session HttpOnly cookie is passed
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders,
      ...options.headers
    }
  };

  const response = await fetch(url, { ...defaultOptions, ...options });

  if (response.status === 401) {
    if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem('mirai_admin_token');
    if (!options.skipAuthEvent) {
      window.dispatchEvent(new Event('mirai:unauthorized'));
    }
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `HTTP ${response.status}: Request failed`);
  }
  return data;
}

// Authentication
export async function loginAdmin(username, password) {
  const data = await fetchWithAuth(`${API_BASE}/auth/login`, {
    method: 'POST',
    body: JSON.stringify({ username, password })
  });
  if (data?.token && typeof sessionStorage !== 'undefined') {
    sessionStorage.setItem('mirai_admin_token', data.token);
  }
  return data;
}

export async function checkAuthMe() {
  return fetchWithAuth(`${API_BASE}/auth/me`, { skipAuthEvent: true });
}

export async function logoutAdmin() {
  if (typeof sessionStorage !== 'undefined') {
    sessionStorage.removeItem('mirai_admin_token');
  }
  return fetchWithAuth(`${API_BASE}/auth/logout`, { method: 'POST', skipAuthEvent: true });
}

export async function changePassword(currentPassword, newPassword) {
  return fetchWithAuth(`${API_BASE}/auth/change-password`, {
    method: 'POST',
    body: JSON.stringify({ currentPassword, newPassword })
  });
}

// Stats & Projects
export async function fetchStats() {
  return fetchWithAuth(`${API_BASE}/stats`);
}

export async function fetchAllProjects() {
  return fetchWithAuth(`${API_BASE}/projects/all`);
}

export async function createProject(projectData) {
  return fetchWithAuth(`${API_BASE}/projects`, {
    method: 'POST',
    body: JSON.stringify(projectData)
  });
}

export async function updateProject(id, projectData) {
  return fetchWithAuth(`${API_BASE}/projects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(projectData)
  });
}

export async function togglePublish(id, currentStatus) {
  return fetchWithAuth(`${API_BASE}/projects/${id}/publish`, {
    method: 'PATCH',
    body: JSON.stringify({ published: !currentStatus })
  });
}

export async function toggleFeature(id, currentStatus) {
  return fetchWithAuth(`${API_BASE}/projects/${id}/feature`, {
    method: 'PATCH',
    body: JSON.stringify({ featured: !currentStatus })
  });
}

export async function reorderProjects(items) {
  return fetchWithAuth(`${API_BASE}/projects/reorder`, {
    method: 'POST',
    body: JSON.stringify({ items })
  });
}

export async function deleteProject(id) {
  return fetchWithAuth(`${API_BASE}/projects/${id}`, { method: 'DELETE' });
}

// GitHub Integration
export async function fetchGitHubRepos(username, page = 1) {
  return fetchWithAuth(`${API_BASE}/github/repos/${encodeURIComponent(username)}?page=${page}&per_page=50`);
}

export async function fetchMultiGitHubRepos(usernames = 'harshkoli1255,harshkolicool') {
  return fetchWithAuth(`${API_BASE}/github/multi-repos?usernames=${encodeURIComponent(usernames)}`);
}

export async function importGitHubRepos(repos, publishImmediately = false) {
  return fetchWithAuth(`${API_BASE}/github/import`, {
    method: 'POST',
    body: JSON.stringify({ repos, publishImmediately })
  });
}

export async function refreshRepoTelemetry(id) {
  return fetchWithAuth(`${API_BASE}/github/refresh/${id}`, { method: 'POST' });
}

export async function importManualProjects(projects) {
  return fetchWithAuth(`${API_BASE}/projects/import`, {
    method: 'POST',
    body: JSON.stringify({ projects })
  });
}

// Open Source Contributions
export async function fetchAllOpenSource() {
  return fetchWithAuth(`${API_BASE}/open-source/all`);
}

export async function fetchGitHubPRs(username) {
  return fetchWithAuth(`${API_BASE}/open-source/github-prs/${encodeURIComponent(username)}`);
}

export async function importOpenSourcePRs(prs, publishImmediately = false) {
  return fetchWithAuth(`${API_BASE}/open-source/import`, {
    method: 'POST',
    body: JSON.stringify({ prs, publishImmediately })
  });
}

export async function createOpenSourceContribution(data) {
  return fetchWithAuth(`${API_BASE}/open-source`, {
    method: 'POST',
    body: JSON.stringify(data)
  });
}

export async function updateOpenSourceContribution(id, data) {
  return fetchWithAuth(`${API_BASE}/open-source/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  });
}

export async function toggleOpenSourcePublish(id, currentStatus) {
  return fetchWithAuth(`${API_BASE}/open-source/${id}/publish`, {
    method: 'PATCH',
    body: JSON.stringify({ published: !currentStatus })
  });
}

export async function toggleOpenSourceFeature(id, currentStatus) {
  return fetchWithAuth(`${API_BASE}/open-source/${id}/feature`, {
    method: 'PATCH',
    body: JSON.stringify({ featured: !currentStatus })
  });
}

export async function reorderOpenSource(items) {
  return fetchWithAuth(`${API_BASE}/open-source/reorder`, {
    method: 'POST',
    body: JSON.stringify({ items })
  });
}

export async function deleteOpenSourceContribution(id) {
  return fetchWithAuth(`${API_BASE}/open-source/${id}`, { method: 'DELETE' });
}

// CMS Content Collections
export async function fetchAdminContent() {
  return fetchWithAuth(`${API_BASE}/content/all`);
}

export async function createCMSItem(collection, data) {
  return fetchWithAuth(`${API_BASE}/content/${collection}`, {
    method: 'POST',
    body: JSON.stringify(data)
  });
}

export async function updateCMSItem(collection, id, data) {
  return fetchWithAuth(`${API_BASE}/content/${collection}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  });
}

export async function deleteCMSItem(collection, id) {
  return fetchWithAuth(`${API_BASE}/content/${collection}/${id}`, {
    method: 'DELETE'
  });
}

export async function clearAllDemoData() {
  return fetchWithAuth(`${API_BASE}/content/clear-demo`, {
    method: 'POST'
  });
}

export async function fetchSiteSettings() {
  return fetchWithAuth(`${API_BASE}/content/settings`);
}

export async function updateSiteSettings(settings) {
  return fetchWithAuth(`${API_BASE}/content/settings`, {
    method: 'PUT',
    body: JSON.stringify(settings)
  });
}

// File Uploads (Images & PDF Resumes)
export async function uploadImageFile(file) {
  const formData = new FormData();
  formData.append('image', file);

  const token = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('mirai_admin_token') : null;
  const headers = token ? { 'Authorization': `Bearer ${token}` } : {};

  const res = await fetch(`${API_BASE}/upload/image`, {
    method: 'POST',
    credentials: 'include',
    headers,
    body: formData
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Failed to upload image');
  return data;
}

export async function uploadResumeFile(file) {
  const formData = new FormData();
  formData.append('resume', file);

  const token = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('mirai_admin_token') : null;
  const headers = token ? { 'Authorization': `Bearer ${token}` } : {};

  const res = await fetch(`${API_BASE}/upload/resume`, {
    method: 'POST',
    credentials: 'include',
    headers,
    body: formData
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Failed to upload resume PDF');
  return data;
}

// Messages & Profile
export async function fetchMessages() {
  return fetchWithAuth(`${API_BASE}/messages`);
}

export async function toggleMessageRead(id, currentRead) {
  return fetchWithAuth(`${API_BASE}/messages/${id}/read`, {
    method: 'PATCH',
    body: JSON.stringify({ read: !currentRead })
  });
}

export async function deleteMessage(id) {
  return fetchWithAuth(`${API_BASE}/messages/${id}`, { method: 'DELETE' });
}

export async function fetchProfile() {
  return fetchWithAuth(`${API_BASE}/profile`);
}

export async function updateProfile(profileData) {
  return fetchWithAuth(`${API_BASE}/profile`, {
    method: 'PUT',
    body: JSON.stringify(profileData)
  });
}

// Studio V2: Duplicates, Bulk Actions, Media Library, Inbox Star/Archive, Activity & Health
export async function fetchDuplicateProjects() {
  return fetchWithAuth(`${API_BASE}/projects/duplicates`);
}

export async function bulkProjectAction(payload) {
  return fetchWithAuth(`${API_BASE}/projects/bulk`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
}

export async function fetchMediaLibrary() {
  return fetchWithAuth(`${API_BASE}/upload/media`);
}

export async function deleteMediaAsset(url, force = false) {
  return fetchWithAuth(`${API_BASE}/upload/media`, {
    method: 'DELETE',
    body: JSON.stringify({ url, force })
  });
}

export async function toggleMessageStar(id, currentStar) {
  return fetchWithAuth(`${API_BASE}/messages/${id}/star`, {
    method: 'PATCH',
    body: JSON.stringify({ starred: !currentStar })
  });
}

export async function toggleMessageArchive(id, currentArchive) {
  return fetchWithAuth(`${API_BASE}/messages/${id}/archive`, {
    method: 'PATCH',
    body: JSON.stringify({ archived: !currentArchive })
  });
}

export async function fetchActivityLogs() {
  return fetchWithAuth(`${API_BASE}/activity`);
}

export async function fetchSystemHealth() {
  return fetchWithAuth(`${API_BASE}/system-health`);
}
