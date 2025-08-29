import React from 'react';
import type { HistoryItem } from '../App';
import { ClockIcon, TrashIcon, StarIcon, StarIconOutline } from '../components/Icons';

interface HistoryViewProps {
  history: HistoryItem[];
  favorites: HistoryItem[];
  onClear: () => void;
  onToggleFavorite: (item: HistoryItem) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ history, favorites, onClear, onToggleFavorite }) => {
  const checkerboardStyle: React.CSSProperties = {
    backgroundImage: `
      linear-gradient(45deg, rgba(0,0,0,0.05) 25%, transparent 25%), 
      linear-gradient(-45deg, rgba(0,0,0,0.05) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, rgba(0,0,0,0.05) 75%),
      linear-gradient(-45deg, transparent 75%, rgba(0,0,0,0.05) 75%)`,
    backgroundSize: '16px 16px',
    backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px'
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <header className="mb-8 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Generation History
          </h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">
            Review your previously generated emojis.
          </p>
        </div>
        {history.length > 0 && (
            <button
            onClick={onClear}
            className="flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg transition-colors text-sm font-medium bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:hover:bg-red-900/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
            <TrashIcon className="w-5 h-5" />
            <span>Clear History</span>
            </button>
        )}
      </header>

      <main className="bg-white dark:bg-white/5 backdrop-blur-lg border border-slate-200 dark:border-white/10 shadow-2xl rounded-xl p-4 sm:p-6">
        {history.length === 0 ? (
          <div className="text-center text-slate-500 dark:text-slate-400 py-24">
            <ClockIcon className="w-16 h-16 mx-auto text-slate-400 dark:text-slate-500" />
            <p className="mt-4 text-lg font-semibold">No history yet</p>
            <p className="text-sm mt-1">Your generated emojis will appear here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {history.map((item) => {
              const isFavorited = favorites.some(fav => fav.id === item.id);
              return (
                <div
                  key={item.id}
                  className="group relative flex flex-col space-y-2 p-2 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-all text-left"
                >
                   <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(item);
                    }}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-black/60"
                    aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    {isFavorited ? <StarIcon className="w-5 h-5 text-amber-400" /> : <StarIconOutline className="w-5 h-5" />}
                  </button>
                  <div 
                    className={`w-full aspect-square rounded-md overflow-hidden ring-1 ring-slate-200 dark:ring-white/10 shadow-lg ${isFavorited ? 'ring-2 ring-amber-400' : ''}`}
                    style={checkerboardStyle}
                  >
                    <img
                      src={item.emojiUrl}
                      alt={item.prompt}
                      className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug line-clamp-3">
                      {item.prompt}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};