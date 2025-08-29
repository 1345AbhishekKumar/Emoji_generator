import React from 'react';
import { TrashIcon, StarIcon, SunIcon, MoonIcon } from '../components/Icons';

interface SettingsViewProps {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  onClearHistory: () => void;
  onClearFavorites: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ theme, setTheme, onClearHistory, onClearFavorites }) => {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Settings
        </h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          Manage your application preferences and data.
        </p>
      </header>

      {/* Appearance Section */}
      <div className="bg-white dark:bg-white/5 backdrop-blur-lg border border-slate-200 dark:border-white/10 shadow-lg rounded-xl">
        <div className="p-6 border-b border-slate-200 dark:border-white/10">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Appearance</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Customize the look and feel of the app.</p>
        </div>
        <div className="p-6">
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
            Theme
          </label>
          <div className="flex space-x-2 rounded-lg bg-slate-200 dark:bg-slate-800 p-1">
            <button
              onClick={() => setTheme('light')}
              className={`w-full flex items-center justify-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                theme === 'light' ? 'bg-white text-violet-600 shadow' : 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-700'
              }`}
            >
              <SunIcon className="w-5 h-5" />
              <span>Light</span>
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`w-full flex items-center justify-center space-x-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                theme === 'dark' ? 'bg-slate-900 text-violet-400 shadow' : 'text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-700'
              }`}
            >
              <MoonIcon className="w-5 h-5" />
              <span>Dark</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Data Management Section */}
      <div className="bg-white dark:bg-white/5 backdrop-blur-lg border border-slate-200 dark:border-white/10 shadow-lg rounded-xl">
        <div className="p-6 border-b border-slate-200 dark:border-white/10">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Data Management</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage your generated emojis and favorites.</p>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-2 sm:mb-0">
              <p className="font-medium text-slate-700 dark:text-slate-200">Clear Generation History</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">This will permanently delete all your past emoji creations.</p>
            </div>
            <button
              onClick={onClearHistory}
              className="flex-shrink-0 flex items-center justify-center space-x-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:hover:bg-red-900/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <TrashIcon className="w-5 h-5" />
              <span>Clear</span>
            </button>
          </div>
          <div className="border-t border-slate-200 dark:border-white/10"></div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-2 sm:mb-0">
              <p className="font-medium text-slate-700 dark:text-slate-200">Clear Favorites</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">This will permanently remove all your saved favorite emojis.</p>
            </div>
            <button
              onClick={onClearFavorites}
              className="flex-shrink-0 flex items-center justify-center space-x-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:hover:bg-red-900/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <StarIcon className="w-5 h-5" />
              <span>Clear</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};