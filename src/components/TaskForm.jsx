// Name: Laraib Aziz | Registration No: 2500611
import { useEffect, useState } from 'react';
import { ApiError } from '../api/client';
const blank = { title: '', description: '', points: 3, status: 'todo', assignee: '' };
export default function TaskForm({ initial = blank, onSubmit, submitLabel = 'Save task' }) {
  const [form, setForm] = useState({ ...blank, ...initial });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  useEffect(() => setForm({ ...blank, ...initial }), [initial]);
  function handleChange(e) { const { name, value } = e.target; setForm(old => ({ ...old, [name]: name === 'points' ? value : value })); setErrors(old => ({ ...old, [name]: '' })); }
  function validate() { const next = {}; if (form.title.trim().length < 3) next.title = 'Title must be at least 3 characters.'; const points = Number(form.points); if (!Number.isInteger(points) || points < 1 || points > 13) next.points = 'Enter whole story points from 1 to 13.'; return next; }
  async function handleSubmit(e) { e.preventDefault(); setMessage(''); const next = validate(); setErrors(next); if (Object.keys(next).length) return; setSaving(true); try { await onSubmit({ ...form, points: Number(form.points) }); } catch (err) { if (err instanceof ApiError) { setErrors(err.errors || {}); setMessage(err.message); } else setMessage(err.message || 'Something went wrong.'); } finally { setSaving(false); } }
  return <form className="edit-form" onSubmit={handleSubmit} noValidate>{message && <div className="error-banner">{message}</div>}<label className="form-field"><span>Task title</span><input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Complete API integration"/><small className="err">{errors.title}</small></label><label className="form-field"><span>Description <em>Optional</em></span><textarea name="description" value={form.description} onChange={handleChange} rows="3" placeholder="Add task details…"/></label><div className="form-row"><label className="form-field"><span>Story points (1–13)</span><input name="points" type="number" min="1" max="13" step="1" value={form.points} onChange={handleChange}/><small className="err">{errors.points}</small></label><label className="form-field"><span>Assignee <em>Optional</em></span><input name="assignee" value={form.assignee} onChange={handleChange} placeholder="Who is working on this?"/><small className="err">{errors.assignee}</small></label></div><label className="form-field"><span>Status</span><select name="status" value={form.status} onChange={handleChange}><option value="todo">To do</option><option value="doing">Doing</option><option value="done">Done</option></select><small className="err">{errors.status}</small></label><button className="add-button" disabled={saving}>{saving ? 'Saving…' : submitLabel}</button></form>;
}
