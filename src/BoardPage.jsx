// Name: Laraib Aziz | Registration No: 2500611
import { useEffect, useMemo, useState } from "react";
import { tasksApi } from "./api/client";
import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";
const columns = [{id:"todo",label:"To do"},{id:"doing",label:"Doing"},{id:"done",label:"Done"}];
export default function BoardPage() {
  const [tasks,setTasks]=useState([]);
  const [search,setSearch]=useState("");
  const [error,setError]=useState("");
  async function load(){ try { setError(""); setTasks(await tasksApi.list()); } catch { setError("Could not load tasks."); } }
  useEffect(()=>{load();},[]);
  async function add(data){ try { const task=await tasksApi.create(data); setTasks(old=>[...old,task]); } catch(e){setError(e.message);} }
  function move(id,status){setTasks(old=>{const next=old.map(t=>t.id===id?{...t,status}:t);localStorage.setItem("laraib-sprint-tasks",JSON.stringify(next));return next;});}
  const filtered=useMemo(()=>tasks.filter(t=>t.title.toLowerCase().includes(search.toLowerCase())),[tasks,search]);
  return <main className="container">
    <header><div><p className="eyebrow">AIR UNIVERSITY · CS-301L</p><h1>Sprint Board</h1></div><span className="student">Laraib Aziz · 2500611</span></header>
    <TaskForm onCreate={add}/>
    <input className="search" aria-label="Search tasks" placeholder="Search tasks" value={search} onChange={e=>setSearch(e.target.value)}/>
    {error && <p role="alert">{error}</p>}
    {filtered.length===0 && <p className="empty">No tasks match</p>}
    <section className="board">{columns.map(c=><div className="column" key={c.id}><h2>{c.label}<span>{filtered.filter(t=>t.status===c.id).length}</span></h2>{filtered.filter(t=>t.status===c.id).map(t=><TaskCard key={t.id} task={t} onMove={move}/>)}</div>)}</section>
  </main>;
}
