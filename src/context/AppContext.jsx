import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(undefined);

const MOCK_MEMBERS = [
  { id: '1', name: 'Rahul Sharma', email: 'rahul@example.com', role: 'Frontend Developer', tasksAssigned: 3, progress: 75 },
  { id: '2', name: 'Priya Reddy', email: 'priya@example.com', role: 'UI/UX Designer', tasksAssigned: 2, progress: 50 },
  { id: '3', name: 'Arjun Patel', email: 'arjun@example.com', role: 'Backend Developer', tasksAssigned: 4, progress: 90 },
  { id: '4', name: 'Sneha Iyer', email: 'sneha@example.com', role: 'Project Manager', tasksAssigned: 1, progress: 100 },
  { id: '5', name: 'Karan Singh', email: 'karan@example.com', role: 'QA Engineer', tasksAssigned: 2, progress: 30 },
];

const MOCK_TASKS = [
  { id: 't1', title: 'Design System Update', description: 'Update the primary color palette and component library.', assignedTo: '2', status: 'In Progress', priority: 'High', dueDate: '2024-03-01' },
  { id: 't2', title: 'API Integration', description: 'Connect the dashboard to the new analytics endpoint.', assignedTo: '1', status: 'Pending', priority: 'Medium', dueDate: '2024-03-05' },
  { id: 't3', title: 'Database Migration', description: 'Migrate legacy data to the new schema.', assignedTo: '3', status: 'Completed', priority: 'High', dueDate: '2024-02-20' },
  { id: 't4', title: 'User Testing', description: 'Conduct usability tests with 5 participants.', assignedTo: '4', status: 'Completed', priority: 'Low', dueDate: '2024-02-25' },
];

export const AppProvider = ({ children }) => {
  const [tasks, setTasks] = useState(MOCK_TASKS);
  const [members, setMembers] = useState(MOCK_MEMBERS);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'light';
  });
  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem('auth_user');
    return saved ? { user: JSON.parse(saved), isAuthenticated: true } : { user: null, isAuthenticated: false };
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const addTask = (task) => {
    const newTask = { ...task, id: Math.random().toString(36).substr(2, 9) };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (id, updates) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const addMember = (member) => {
    const newMember = {
      ...member,
      id: Math.random().toString(36).substr(2, 9),
      tasksAssigned: 0,
      progress: 0
    };
    setMembers(prev => [...prev, newMember]);
  };

  const updateMember = (id, updates) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const deleteMember = (id) => {
    setMembers(prev => prev.filter(m => m.id !== id));
    // Also clear tasks assigned to this member
    setTasks(prev => prev.filter(t => t.assignedTo !== id));
  };

  const login = (email) => {
    const user = { id: 'u1', name: 'Rahul Sharma', email };
    setAuth({ user, isAuthenticated: true });
    localStorage.setItem('auth_user', JSON.stringify(user));
  };

  const logout = () => {
    setAuth({ user: null, isAuthenticated: false });
    localStorage.removeItem('auth_user');
  };

  const signup = (name, email) => {
    const user = { id: 'u1', name, email };
    setAuth({ user, isAuthenticated: true });
    localStorage.setItem('auth_user', JSON.stringify(user));
  };

  return (
    <AppContext.Provider value={{
      tasks, members, theme, auth, toggleTheme, addTask, updateTask, deleteTask, 
      addMember, updateMember, deleteMember, login, logout, signup,
      searchQuery, setSearchQuery
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
