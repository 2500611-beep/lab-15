// Name: Laraib Aziz | Registration No: 2500611
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { tasksApi } from '../api/client';
const TasksContext = createContext(null);
export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const reload = useCallback(async () => { setLoading(true); setError(''); try { setTasks(await tasksApi.list()); } catch (e) { setError(e.message || 'Could not load tasks.'); } finally { setLoading(false); } }, []);
  useEffect(() => { reload(); }, [reload]);
  const run = useCallback(async action => { setActionError(''); try { const result = await action(); setTasks(await tasksApi.list()); return result; } catch (e) { setActionError(e.message || 'Request failed.'); throw e; } }, []);
  const addTask = useCallback(data => run(() => tasksApi.create(data)), [run]);
  const updateTask = useCallback((id, data) => run(() => tasksApi.update(id, data)), [run]);
  const patchTask = useCallback((id, data) => run(() => tasksApi.patch(id, data)), [run]);
  const removeTask = useCallback(id => run(() => tasksApi.remove(id)), [run]);
  const value = useMemo(() => ({ tasks, loading, error, actionError, reload, addTask, updateTask, patchTask, removeTask }), [tasks, loading, error, actionError, reload, addTask, updateTask, patchTask, removeTask]);
  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}
export function useTasks() { const value = useContext(TasksContext); if (!value) throw new Error('useTasks must be used inside TasksProvider'); return value; }
