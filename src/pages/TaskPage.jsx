// Name: Laraib Aziz | Registration No: 2500611
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { tasksApi } from '../api/client';
import { useTasks } from '../context/TasksContext';
import Status from '../components/Status';
import TaskForm from '../components/TaskForm';
export default function TaskPage() { const { id } = useParams(); const navigate = useNavigate(); const { updateTask, removeTask } = useTasks(); const [task, setTask] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); async function load() { setLoading(true); setError(''); try { setTask(await tasksApi.get(id)); } catch (e) { setError(e.message); } finally { setLoading(false); } } useEffect(() => { load(); }, [id]); async function save(data) { await updateTask(id, data); navigate('/'); } async function remove() { if (window.confirm('Delete this task permanently?')) { await removeTask(id); navigate('/'); } } return <main className="page-shell"><p className="eyebrow">TASK DETAILS</p><h1>Edit task</h1><Status loading={loading} error={error} onRetry={load}/>{!loading && !error && task && <><p className="hero-copy">Update the task details or remove this card from the sprint.</p><TaskForm key={task.id} initial={task} onSubmit={save} submitLabel="Save changes"/><button className="delete-main" onClick={remove}>Delete this task</button></>}<Link className="back-link" to="/">← Back to board</Link></main>; }
