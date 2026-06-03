import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import api from '../api/axiosConfig'; // ← import nuevo

interface Task {
  id: number;
  title: string;
  priority: string;
  completed: boolean;
}

interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id'>) => Promise<void>;
  toggleComplete: (id: number) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  editTask: (task: Task) => Promise<void>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const fetchTasks = async () => {
    try {
      const { data } = await api.get('/tasks'); // ← antes: fetch(API_URL)
      setTasks(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (newTask: Omit<Task, 'id'>) => {
    try {
      const { data } = await api.post('/tasks', { ...newTask, userId: 1 }); // ← antes: fetch POST
      setTasks(prev => [...prev, data]);
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const toggleComplete = async (id: number) => {
    try {
      const task = tasks.find(t => t.id === id);
      if (!task) return;
      const { data } = await api.patch(`/tasks/${id}`, { completed: !task.completed }); // ← antes: fetch PATCH
      setTasks(prev => prev.map(t => (t.id === id ? data : t)));
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await api.delete(`/tasks/${id}`); // ← antes: fetch DELETE
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const editTask = async (updatedTask: Task) => {
    try {
      const { data } = await api.patch(`/tasks/${updatedTask.id}`, updatedTask); // ← antes: fetch PATCH
      setTasks(prev => prev.map(t => (t.id === updatedTask.id ? data : t)));
    } catch (error) {
      console.error('Error editing task:', error);
    }
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleComplete, deleteTask, editTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used within TaskProvider');
  return context;
};