// All API calls go through this module. Never call fetch() directly in components or hooks.

const BASE = '/api/tasks';

const handle = async (res) => {
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Request failed');
  return json.data;
};

export const fetchTasks = (filters = {}) => {
  const params = new URLSearchParams(
    Object.fromEntries(Object.entries(filters).filter(([, v]) => v !== undefined))
  );
  const query = params.toString() ? `?${params}` : '';
  return fetch(`${BASE}${query}`).then(handle);
};

export const createTask = (task) =>
  fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  }).then(handle);

export const updateTask = (id, updates) =>
  fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  }).then(handle);

export const deleteTask = (id) =>
  fetch(`${BASE}/${id}`, { method: 'DELETE' }).then(handle);
