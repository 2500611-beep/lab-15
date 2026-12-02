// Name: Laraib Aziz | Registration No: 2500611
import { useEffect, useMemo, useState } from "react";
import { tasksApi } from "./api/client";
import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";

const columns = [
  { id: "todo", label: "To do", subtitle: "Ready to start", symbol: "✦" },
  { id: "doing", label: "Doing", subtitle: "Work in motion", symbol: "◷" },
  { id: "done", label: "Done", subtitle: "Nicely done", symbol: "✓" }
];

export default function BoardPage() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      setLoading(true);
      setError("");
      setTasks(await tasksApi.list());
    } catch {
      setError("We couldn't load your tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function add(data) {
    try {
      setError("");
      const task = await tasksApi.create(data);
      setTasks(old => [...old, task]);
    } catch (e) {
      setError(e.message || "Could not add task.");
    }
  }

  function move(id, status) {
    setTasks(old => {
      const next = old.map(task => task.id === id ? { ...task, status } : task);
      localStorage.setItem("laraib-sprint-tasks", JSON.stringify(next));
      return next;
    });
  }

  const filtered = useMemo(
    () => tasks.filter(task => task.title.toLowerCase().includes(search.trim().toLowerCase())),
    [tasks, search]
  );
  const completed = tasks.filter(task => task.status === "done").length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  return (
    <main className="app-shell">
      <nav className="topbar">
        <a className="brand" href="/" aria-label="FocusBoard home">
          <span className="brand-mark">F</span>
          <span>focus<span className="brand-accent">board</span></span>
        </a>
        <div className="topbar-right">
          <span className="course-pill">AIR UNIVERSITY <i /> CS-301L</span>
          <span className="student-avatar">LA</span>
          <span className="student-name">Laraib Aziz <small>2500611</small></span>
        </div>
      </nav>

      <section className="hero">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1>Good work starts<br/><span>with a clear plan.</span></h1>
          <p className="hero-copy">Organize your tasks, keep your team in sync, and make progress one card at a time.</p>
        </div>
        <div className="progress-panel">
          <div className="progress-heading"><span>Board progress</span><strong>{progress}%</strong></div>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
          <div className="progress-foot"><span>{completed} completed</span><span>{tasks.length} total tasks</span></div>
          <div className="hero-decoration">✦</div>
        </div>
      </section>

      <section className="overview">
        <div className="overview-title"><div><p className="eyebrow">QUICK OVERVIEW</p><h2>Your sprint at a glance</h2></div><span className="live-label"><i /> LIVE BOARD</span></div>
        <div className="stat-grid">
          <div className="stat-card"><span className="stat-icon purple">▦</span><div><small>Total tasks</small><strong>{tasks.length}</strong></div></div>
          <div className="stat-card"><span className="stat-icon amber">◷</span><div><small>In progress</small><strong>{tasks.filter(t => t.status === "doing").length}</strong></div></div>
          <div className="stat-card"><span className="stat-icon green">✓</span><div><small>Completed</small><strong>{completed}</strong></div></div>
        </div>
      </section>

      <section className="create-section">
        <div className="section-heading"><div><p className="eyebrow">CAPTURE AN IDEA</p><h2>Add a new task</h2></div><span className="optional-note">Assignee is optional</span></div>
        <TaskForm onCreate={add}/>
      </section>

      <section className="board-section">
        <div className="board-toolbar">
          <div><p className="eyebrow">PLAN · TRACK · COMPLETE</p><h2>Sprint board <span className="task-total">{filtered.length}</span></h2></div>
          <label className="search-wrap"><span>⌕</span><input aria-label="Search tasks" placeholder="Search tasks by title..." value={search} onChange={e => setSearch(e.target.value)}/>{search && <button className="clear-search" onClick={() => setSearch("")} aria-label="Clear search">×</button>}</label>
        </div>
        {error && <div className="error-banner" role="alert">{error}<button onClick={load}>Retry</button></div>}
        {loading ? <div className="loading-state">Preparing your board…</div> : filtered.length === 0 ? (
          <div className="empty-state"><span>⌕</span><h3>No tasks match</h3><p>Try another keyword or clear your search to see all tasks.</p><button onClick={() => setSearch("")}>Clear search</button></div>
        ) : (
          <div className="board-grid">
            {columns.map(column => {
              const columnTasks = filtered.filter(task => task.status === column.id);
              return <section className={`board-column ${column.id}`} key={column.id}>
                <div className="column-heading">
                  <div className="column-title-wrap"><span className="column-symbol">{column.symbol}</span><div><h3>{column.label}</h3><p>{column.subtitle}</p></div></div>
                  <span className="column-count">{columnTasks.length}</span>
                </div>
                <div className="column-cards">
                  {columnTasks.length ? columnTasks.map(task => <TaskCard key={task.id} task={task} onMove={move}/>) : <div className="column-empty">No tasks here yet</div>}
                </div>
              </section>;
            })}
          </div>
        )}
      </section>
      <footer className="footer"><span>FOCUSBOARD</span><span>CS-301L · Full Stack Web Development Lab</span><span>Made by Laraib Aziz · 2500611</span></footer>
    </main>
  );
}
