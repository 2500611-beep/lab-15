// Name: Laraib Aziz | Registration No: 2500611
const KEY = 'laraib-sprint-tasks';
const STATUSES = ['todo', 'doing', 'done'];
const SEED = [
  { id: 1, title: 'Connect cart to the API', description: 'Connect the shopping cart frontend to the REST API.', points: 8, status: 'todo', assignee: 'Laraib' },
  { id: 2, title: 'Design checkout page', description: 'Create a responsive checkout page.', points: 5, status: 'doing', assignee: 'Ayesha' },
  { id: 3, title: 'Test login flow', description: 'Check the login and logout flow.', points: 3, status: 'done', assignee: 'Ali' },
  { id: 4, title: 'Write the README', description: 'Add setup instructions and screenshots.', points: 2, status: 'todo', assignee: '' }
];
const wait = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));
export class ApiError extends Error {
  constructor(message, status, errors = {}) { super(message); this.name = 'ApiError'; this.status = status; this.errors = errors; }
}
function read() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved !== null) { const items = JSON.parse(saved); return Array.isArray(items) ? items.map((x, i) => ({ points: 3, status: 'todo', assignee: '', description: '', ...x, id: x.id ?? i + 1 })) : SEED; }
  } catch { /* use seed when saved JSON is damaged */ }
  localStorage.setItem(KEY, JSON.stringify(SEED));
  return SEED;
}
function save(items) { localStorage.setItem(KEY, JSON.stringify(items)); }
function clean(input = {}) {
  const data = {
    title: String(input.title ?? '').trim(),
    description: String(input.description ?? '').trim(),
    assignee: String(input.assignee ?? '').trim(),
    points: Number(input.points),
    status: STATUSES.includes(input.status) ? input.status : 'todo'
  };
  const errors = {};
  if (data.title.length < 3) errors.title = 'Title must be at least 3 characters.';
  if (!Number.isInteger(data.points) || data.points < 1 || data.points > 13) errors.points = 'Story points must be a whole number from 1 to 13.';
  if (!STATUSES.includes(input.status ?? 'todo')) errors.status = 'Choose a valid status.';
  if (Object.keys(errors).length) throw new ApiError('Please correct the highlighted fields.', 400, errors);
  return data;
}
export const tasksApi = {
  async list() { await wait(); return read(); },
  async get(id) { await wait(); const item = read().find(x => String(x.id) === String(id)); if (!item) throw new ApiError('Task not found.', 404); return item; },
  async create(input) { await wait(); const data = clean(input); const items = read(); const task = { ...data, id: Date.now() + Math.floor(Math.random() * 1000) }; save([...items, task]); return task; },
  async update(id, input) { await wait(); const items = read(); if (!items.some(x => String(x.id) === String(id))) throw new ApiError('Task not found.', 404); const data = clean(input); const updated = items.map(x => String(x.id) === String(id) ? { ...data, id: x.id } : x); save(updated); return updated.find(x => String(x.id) === String(id)); },
  async patch(id, changes) { await wait(); const items = read(); const old = items.find(x => String(x.id) === String(id)); if (!old) throw new ApiError('Task not found.', 404); const merged = { ...old, ...changes }; const data = clean(merged); const updated = items.map(x => String(x.id) === String(id) ? { ...data, id: x.id } : x); save(updated); return updated.find(x => String(x.id) === String(id)); },
  async remove(id) { await wait(); const items = read(); if (!items.some(x => String(x.id) === String(id))) throw new ApiError('Task not found.', 404); save(items.filter(x => String(x.id) !== String(id))); return null; }
};
