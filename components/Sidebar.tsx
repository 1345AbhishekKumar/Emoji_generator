import React from 'react';
import type { View } from '../App';
import { RectangleGroupIcon, ClockIcon, StarIcon, Cog6ToothIcon, ArrowLeftOnRectangleIcon, LogoIcon } from './Icons';
import { StatsWidget } from './StatsWidget';

interface SidebarProps {
  activeView: View;
  setView: (view: View) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setView }) => {
  return (
    <aside className="bg-slate-100/80 dark:bg-white/5 backdrop-blur-xl w-64 p-6 flex-col space-y-4 border-r border-slate-200/80 dark:border-white/10 hidden md:flex">
      <div className="flex items-center space-x-2.5 mb-6">
        <div className="p-2 bg-violet-500/20 rounded-lg">
            <LogoIcon className="w-7 h-7 text-violet-500 dark:text-violet-400" />
        </div>
        <h1 className="text-xl font-bold text-slate-800 dark:text-white tracking-tighter">Emoji AI</h1>
      </div>
      
      <nav className="flex-1 flex flex-col space-y-2">
        <p className="text-xs text-slate-500 dark:text-slate-500 uppercase font-semibold pt-2 pb-1 px-3">Menu</p>
        <NavItem
          label="Dashboard"
          icon={<RectangleGroupIcon className="w-5 h-5" />}
          isActive={activeView === 'dashboard'}
          onClick={() => setView('dashboard')}
        />
        <NavItem
          label="History"
          icon={<ClockIcon className="w-5 h-5" />}
          isActive={activeView === 'history'}
          onClick={() => setView('history')}
        />
        <NavItem
          label="Favorites"
          icon={<StarIcon className="w-5 h-5" />}
          isActive={activeView === 'favorites'}
          onClick={() => setView('favorites')}
        />
        <p className="text-xs text-slate-500 dark:text-slate-500 uppercase font-semibold pt-4 pb-1 px-3">Account</p>
        <NavItem
          label="Settings"
          icon={<Cog6ToothIcon className="w-5 h-5" />}
          isActive={activeView === 'settings'}
          onClick={() => setView('settings')}
        />
      </nav>

      <div className="space-y-4">
        <StatsWidget />
        <button className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700/50 hover:text-slate-800 dark:hover:text-slate-200 transition-colors">
            <ArrowLeftOnRectangleIcon className="w-5 h-5" />
            <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

interface NavItemProps {
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
  disabled?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ label, icon, isActive, onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
        ${isActive
          ? 'bg-violet-600/80 dark:bg-violet-600/60 text-white shadow-md'
          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700/50 hover:text-slate-900 dark:hover:text-white'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-opacity-75
      `}
      aria-current={isActive ? 'page' : undefined}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};