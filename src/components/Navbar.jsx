// Name: Laraib Aziz | Registration No: 2500611
import { NavLink } from 'react-router-dom';
import { useTasks } from '../context/TasksContext';
export default function Navbar() {
  const { tasks } = useTasks();
  return <header className="topbar"><a className="brand" href="/"><span className="brand-mark">F</span><span>focus<span className="brand-accent">board</span></span></a><nav className="nav-links"><NavLink to="/" end>Board <b>{tasks.length}</b></NavLink><NavLink to="/new">New task</NavLink></nav><div className="topbar-right"><span className="course-pill">AIR UNIVERSITY <i/> CS-301L</span><span className="student-avatar">LA</span><span className="student-name">Laraib Aziz<small>2500611</small></span></div></header>;
}
