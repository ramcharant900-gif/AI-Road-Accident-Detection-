const API_BASE = '';

async function handleResponse(res) {
  if (!res.ok) {
    let msg = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.detail) msg = typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail);
    } catch {
      const text = await res.text().catch(() => '');
      if (text) msg = text;
    }
    throw new Error(msg);
  }
  return res.json();
}

export async function fetchHealth() {
  const res = await fetch(`${API_BASE}/api/health`);
  return handleResponse(res);
}

export async function fetchDashboard() {
  const res = await fetch(`${API_BASE}/api/dashboard`);
  return handleResponse(res);
}

export async function fetchSettings() {
  const res = await fetch(`${API_BASE}/api/settings`);
  return handleResponse(res);
}

export async function saveSettings(settings) {
  const res = await fetch(`${API_BASE}/api/settings`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings),
  });
  return handleResponse(res);
}

export async function fetchAnalyses() {
  const res = await fetch(`${API_BASE}/api/analyses`);
  return handleResponse(res);
}

export async function deleteAnalysis(analysisId) {
  const res = await fetch(`${API_BASE}/api/analyses/${analysisId}`, { method: 'DELETE' });
  return handleResponse(res);
}

export async function uploadVideo(file, groundTruthJson = '') {
  const formData = new FormData();
  formData.append('file', file);
  if (groundTruthJson && groundTruthJson.trim()) {
    formData.append('ground_truth_json', groundTruthJson.trim());
  }
  const res = await fetch(`${API_BASE}/api/videos/upload`, {
    method: 'POST',
    body: formData,
  });
  return handleResponse(res);
}

export async function submitGroundTruthEvaluation(analysisId, gtEvents) {
  const res = await fetch(`${API_BASE}/api/analyses/${analysisId}/evaluate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(gtEvents),
  });
  return handleResponse(res);
}
