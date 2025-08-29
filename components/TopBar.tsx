import React, { useState } from 'react';
import { ChevronDownIcon } from './Icons';

export const TopBar: React.FC = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    return (
        <header className="flex-shrink-0 bg-white/80 dark:bg-white/5 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
                {/* Search Bar Placeholder */}
                <div className="w-full max-w-md">
                   <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 dark:text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                           <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.28l4.69 4.69a.75.75 0 11-1.06 1.06l-4.69-4.69A8.25 8.25 0 012.25 10.5z" clipRule="evenodd" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search prompts or emojis..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-200/50 dark:bg-slate-900/50 border border-transparent rounded-lg text-slate-800 dark:text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
                        />
                   </div>
                </div>

                {/* Profile Dropdown */}
                <div className="relative">
                    <button 
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center space-x-2 rounded-full p-1 pr-3 bg-slate-200/50 dark:bg-slate-800/50 hover:bg-slate-300/50 dark:hover:bg-slate-700/50 transition-colors"
                    >
                        <img 
                            className="w-8 h-8 rounded-full" 
                            src="https://avatar.vercel.sh/emoji-ai-user" 
                            alt="User profile" 
                        />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">User</span>
                        <ChevronDownIcon className={`w-5 h-5 text-slate-500 dark:text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-56 origin-top-right bg-white dark:bg-slate-800 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-10">
                            <div className="py-1">
                                <div className="px-4 py-2 text-sm border-b border-slate-200 dark:border-slate-700">
                                    <p className="font-semibold text-slate-800 dark:text-slate-200">Credits</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">150 / 200 remaining</p>
                                </div>
                                <a href="#" className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">Account</a>
                                <a href="#" className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">Logout</a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};