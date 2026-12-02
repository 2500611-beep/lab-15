// Name: Laraib Aziz | Registration No: 2500611
import { useState } from "react";
export default function TaskForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [description, setDescription] = useState("");
  async function submit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    await onCreate({ title, assignee, description, status: "todo" });
    setTitle(""); setAssignee(""); setDescription("");
  }
  return <form className="task-form" onSubmit={submit}>
    <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Task title" required />
    <input value={assignee} onChange={e=>setAssignee(e.target.value)} placeholder="Assignee (optional)" />
    <input value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description (optional)" />
    <button>Add task</button>
  </form>;
}
