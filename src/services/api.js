const BASE_URL = '/api';

function getAuthHeaders() {
  const token = localStorage.getItem('forgesense_token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export async function loginUser(email, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || 'Login failed');
  }
  const data = await res.json();
  if (data.access_token) {
    localStorage.setItem('forgesense_token', data.access_token);
  }
  return data;
}

export async function registerUser(payload) {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || 'Registration failed');
  }
  const data = await res.json();
  if (data.access_token) {
    localStorage.setItem('forgesense_token', data.access_token);
  }
  return data;
}

export function logoutUser() {
  localStorage.removeItem('forgesense_token');
}

export async function getCurrentUser() {
  const token = localStorage.getItem('forgesense_token');
  const headers = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  const res = await fetch(`${BASE_URL}/auth/me`, { headers });
  if (!res.ok) {
    const fallback = await fetch(`${BASE_URL}/auth/current-user`);
    return fallback.json();
  }
  return res.json();
}

export async function switchUserRole(role) {
  const res = await fetch(`${BASE_URL}/auth/switch-role`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ role })
  });
  return res.json();
}

export async function fetchProjects() {
  const res = await fetch(`${BASE_URL}/projects`, {
    headers: getAuthHeaders()
  });
  return res.json();
}

export async function fetchProjectDetails(projectId) {
  const res = await fetch(`${BASE_URL}/projects/${projectId}`, {
    headers: getAuthHeaders()
  });
  return res.json();
}

export async function createProject(payload) {
  const res = await fetch(`${BASE_URL}/projects`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || 'Failed to create project');
  }
  return res.json();
}

export async function fetchDesignDetails(designId) {
  const res = await fetch(`${BASE_URL}/designs/${designId}`, {
    headers: getAuthHeaders()
  });
  return res.json();
}

export async function createDesign(projectId, payload) {
  const res = await fetch(`${BASE_URL}/projects/${projectId}/designs`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function runCalculation(designId) {
  const res = await fetch(`${BASE_URL}/designs/${designId}/calculate`, {
    method: 'POST',
    headers: getAuthHeaders()
  });
  return res.json();
}

export async function addMaterialInput(designId, payload) {
  const res = await fetch(`${BASE_URL}/designs/${designId}/inputs`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function updateMaterialInput(designId, inputId, payload) {
  const res = await fetch(`${BASE_URL}/designs/${designId}/inputs/${inputId}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload)
  });
  return res.json();
}

export async function deleteMaterialInput(designId, inputId) {
  const res = await fetch(`${BASE_URL}/designs/${designId}/inputs/${inputId}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  return res.json();
}

export async function searchMaterials(params = {}) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${BASE_URL}/materials/search?${query}`, {
    headers: getAuthHeaders()
  });
  return res.json();
}

export async function fetchGrids() {
  const res = await fetch(`${BASE_URL}/materials/grids`, {
    headers: getAuthHeaders()
  });
  return res.json();
}

export async function uploadBomFile(file) {
  const formData = new FormData();
  formData.append('file', file);
  const token = localStorage.getItem('forgesense_token');
  const headers = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}/integrations/upload-bom`, {
    method: 'POST',
    headers,
    body: formData
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || 'Upload failed');
  }
  return res.json();
}

export async function applyUploadedBom(designId, items) {
  const res = await fetch(`${BASE_URL}/designs/${designId}/apply-uploaded-bom`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ items })
  });
  return res.json();
}

export async function compareScenarios(designIds) {
  const res = await fetch(`${BASE_URL}/scenarios/compare`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ design_ids: designIds })
  });
  return res.json();
}

export async function fetchCbamData(designId) {
  const res = await fetch(`${BASE_URL}/reports/cbam-data/${designId}`, {
    headers: getAuthHeaders()
  });
  return res.json();
}

export function getEpdPdfUrl(designId) {
  return `${BASE_URL}/reports/epd-pdf/${designId}`;
}

export function getBrsrPdfUrl(designId) {
  return `${BASE_URL}/reports/brsr-pdf/${designId}`;
}

export function getCbamExcelUrl(designId) {
  return `${BASE_URL}/reports/cbam-excel/${designId}`;
}

export async function fetchAdminMetrics() {
  const res = await fetch(`${BASE_URL}/admin/metrics`, {
    headers: getAuthHeaders()
  });
  return res.json();
}

export async function fetchDecarbonizationBrief(designId, queryType = "hotspots") {
  const res = await fetch(`${BASE_URL}/analysis/decarbonization-brief`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ design_id: designId, query_type: queryType })
  });
  return res.json();
}
