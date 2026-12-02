// Name: Laraib Aziz | Registration No: 2500611
export default function TaskCard({ task, onMove }) {
  return <article className="task-card">
    <h3>{task.title}</h3>
    <p>{task.description || "No description"}</p>
    <small>Assignee: {task.assignee || "Unassigned"}</small>
    <div className="actions">
      <button onClick={()=>onMove(task.id, "todo")}>To do</button>
      <button onClick={()=>onMove(task.id, "doing")}>Doing</button>
      <button onClick={()=>onMove(task.id, "done")}>Done</button>
    </div>
  </article>;
}
