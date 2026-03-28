import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  Moon, 
  Sun, 
  Globe, 
  Camera
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../utils/cn';

const SettingsPage = () => {
  const { theme, toggleTheme, auth } = useApp();

  const sections = [
    {
      title: 'Profile Settings',
      icon: User,
      items: [
        { label: 'Full Name', value: auth.user?.name, type: 'text' },
        { label: 'Email Address', value: auth.user?.email, type: 'email' },
        { label: 'Job Title', value: 'Senior Product Designer', type: 'text' },
      ]
    },
    {
      title: 'Preferences',
      icon: Globe,
      items: [
        { label: 'Language', value: 'English (US)', type: 'select' },
        { label: 'Timezone', value: 'GMT +5:30 (IST)', type: 'select' },
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Settings</h1>
        <p className="text-zinc-500">Manage your account settings and preferences.</p>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                {auth.user?.name.split(' ').map(n => n[0]).join('')}
              </div>
              <button className="absolute -bottom-2 -right-2 p-2 bg-white dark:bg-zinc-800 rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-indigo-600 transition-colors">
                <Camera size={16} />
              </button>
            </div>
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{auth.user?.name}</h2>
              <p className="text-zinc-500">{auth.user?.email}</p>
              <div className="mt-2 flex gap-2">
                <span className="px-2 py-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold uppercase rounded-md">Admin</span>
                <span className="px-2 py-1 bg-zinc-50 dark:bg-zinc-800 text-zinc-500 text-[10px] font-bold uppercase rounded-md">Pro Plan</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-12">
          {sections.map((section, idx) => (
            <div key={idx} className="space-y-6">
              <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                <section.icon size={20} />
                <h3 className="font-bold">{section.title}</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {section.items.map((item, i) => (
                  <div key={i} className="space-y-2">
                    <label className="text-sm font-medium text-zinc-500">{item.label}</label>
                    <input 
                      type={item.type} 
                      defaultValue={item.value}
                      className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="space-y-6">
            <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
              <Moon size={20} />
              <h3 className="font-bold">Appearance</h3>
            </div>
            <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl">
              <div>
                <p className="font-semibold text-zinc-900 dark:text-zinc-100">Dark Mode</p>
                <p className="text-sm text-zinc-500">Switch between light and dark themes.</p>
              </div>
              <button 
                onClick={toggleTheme}
                className={cn(
                  "w-14 h-8 rounded-full p-1 transition-colors duration-300 relative",
                  theme === 'dark' ? 'bg-indigo-600' : 'bg-zinc-300'
                )}
              >
                <motion.div 
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  animate={{ x: theme === 'dark' ? 24 : 0 }}
                  className="w-6 h-6 bg-white rounded-full shadow-sm flex items-center justify-center"
                >
                  {theme === 'dark' ? <Moon size={12} className="text-indigo-600" /> : <Sun size={12} className="text-zinc-400" />}
                </motion.div>
              </button>
            </div>
          </div>

          <div className="pt-6 flex justify-end gap-4">
            <button className="px-6 py-3 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 font-semibold rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all">
              Discard Changes
            </button>
            <button className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 dark:shadow-none">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
