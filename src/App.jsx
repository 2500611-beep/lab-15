// Name: Laraib Aziz | Registration No: 2500611
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TasksProvider } from './context/TasksContext';
import Navbar from './components/Navbar';
import BoardPage from './pages/BoardPage';
import NewTaskPage from './pages/NewTaskPage';
import TaskPage from './pages/TaskPage';
import NotFoundPage from './pages/NotFoundPage';
export default function App() { return <BrowserRouter><TasksProvider><Navbar/><Routes><Route path="/" element={<BoardPage/>}/><Route path="/new" element={<NewTaskPage/>}/><Route path="/task/:id" element={<TaskPage/>}/><Route path="*" element={<NotFoundPage/>}/></Routes></TasksProvider></BrowserRouter>; }
