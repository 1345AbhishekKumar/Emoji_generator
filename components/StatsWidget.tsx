import React from 'react';

export const StatsWidget: React.FC = () => {
    return (
        <div className="p-4 rounded-lg bg-slate-200/50 dark:bg-white/5 border border-slate-300/50 dark:border-white/10 space-y-3">
            <div className="flex justify-between items-center">
                <p className="text-sm text-slate-600 dark:text-slate-300">Emojis Generated</p>
                <p className="text-sm font-bold text-slate-800 dark:text-white">50</p>
            </div>
            <div className="w-full bg-slate-300 dark:bg-slate-700 rounded-full h-1.5">
                <div className="bg-violet-500 h-1.5 rounded-full" style={{width: '25%'}}></div>
            </div>
             <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
                <span>Credits Remaining:</span>
                <span>150 / 200</span>
            </div>
        </div>
    );
};