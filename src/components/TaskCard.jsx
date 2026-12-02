// Name: Laraib Aziz | Registration No: 2500611
import { Link } from 'react-router-dom';
const labels = { todo: 'To do', doing: 'Doing', done: 'Done' };
export default function TaskCard({ task, onMove, onDelete }) {
  const initials = (task.assignee || 'U').trim().split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase();
  return <article className="task-card"><div className="task-card-top"><span className={`task-status ${task.status}`}>{labels[task.status]}</span><span className="pts">{task.points} pts</span></div><h4><Link to={`/task/${task.id}`}>{task.title}</Link></h4><p className="task-description">{task.description || 'No description added.'}</p><div className="task-card-bottom"><div className="assignee"><span className="assignee-avatar">{initials}</span><span><small>ASSIGNEE</small><strong>{task.assignee || 'Unassigned'}</strong></span></div><div className="move-control"><label htmlFor={`move-${task.id}`}>Move to</label><select id={`move-${task.id}`} value={task.status} onChange={e => onMove(task.id, e.target.value)}><option value="todo">To do</option><option value="doing">Doing</option><option value="done">Done</option></select></div></div><div className="card-actions"><Link to={`/task/${task.id}`}>Edit task</Link><button onClick={() => onDelete(task.id)}>Delete</button></div></article>;
}
