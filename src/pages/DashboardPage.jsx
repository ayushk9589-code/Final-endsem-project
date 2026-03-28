import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Clock, 
  Users, 
  Layout, 
  ArrowUpRight,
  TrendingUp
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Mon', tasks: 4 },
  { name: 'Tue', tasks: 7 },
  { name: 'Wed', tasks: 5 },
  { name: 'Thu', tasks: 8 },
  { name: 'Fri', tasks: 12 },
  { name: 'Sat', tasks: 9 },
  { name: 'Sun', tasks: 6 },
];

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <motion.div 
    whileHover={{ y: -4 }}
    className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm"
  >
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-2xl ${color}`}>
        <Icon size={24} />
      </div>
      {trend && (
        <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg">
          <TrendingUp size={12} />
          {trend}
        </span>
      )}
    </div>
    <p className="text-zinc-500 text-sm font-medium">{title}</p>
    <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">{value}</h3>
  </motion.div>
);

const DashboardPage = () => {
  const { tasks, members, searchQuery } = useApp();

  const filteredRecentTasks = tasks
    .filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .slice(0, 5);

  const stats = [
    { 
      title: 'Total Tasks', 
      value: tasks.length, 
      icon: Layout, 
      color: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400',
      trend: '+12%'
    },
    { 
      title: 'Completed', 
      value: tasks.filter(t => t.status === 'Completed').length, 
      icon: CheckCircle2, 
      color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
      trend: '+5%'
    },
    { 
      title: 'In Progress', 
      value: tasks.filter(t => t.status === 'In Progress').length, 
      icon: Clock, 
      color: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400'
    },
    { 
      title: 'Team Members', 
      value: members.length, 
      icon: Users, 
      color: 'bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400'
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Dashboard Overview</h1>
        <p className="text-zinc-500">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">Task Activity</h2>
            <select className="bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl text-sm px-4 py-2 outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '12px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="tasks" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorTasks)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-6">Recent Activity</h2>
          <div className="space-y-6">
            {filteredRecentTasks.length > 0 ? (
              filteredRecentTasks.map((task) => (
                <div key={task.id} className="flex gap-4">
                  <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                    task.status === 'Completed' ? 'bg-emerald-500' : 
                    task.status === 'In Progress' ? 'bg-amber-500' : 'bg-zinc-300'
                  }`} />
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{task.title}</p>
                    <p className="text-xs text-zinc-500 mt-1">Assigned to {members.find(m => m.id === task.assignedTo)?.name}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-zinc-500 text-center py-4">No matching activity found.</p>
            )}
          </div>
          <button className="w-full mt-8 py-3 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/10 rounded-xl transition-all">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
