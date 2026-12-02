// Name: Laraib Aziz | Registration No: 2500611
import { useNavigate, Link } from 'react-router-dom';
import { useTasks } from '../context/TasksContext';
import TaskForm from '../components/TaskForm';
export default function NewTaskPage() { const { addTask } = useTasks(); const navigate = useNavigate(); async function submit(data) { await addTask(data); navigate('/'); } return <main className="page-shell"><p className="eyebrow">SPRINT BACKLOG</p><h1>Create a task</h1><p className="hero-copy">Add a user story, estimate its size, and choose its current status.</p><TaskForm onSubmit={submit} submitLabel="Create task"/><Link className="back-link" to="/">← Back to board</Link></main>; }
