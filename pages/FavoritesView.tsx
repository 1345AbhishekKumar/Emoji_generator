import React from 'react';
import type { HistoryItem } from '../App';
import { StarIcon, ArrowDownTrayIcon } from '../components/Icons';

interface FavoritesViewProps {
  favorites: HistoryItem[];
  onToggleFavorite: (item: HistoryItem) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({ favorites, onToggleFavorite }) => {
  const handleDownload = (emojiUrl: string, prompt: string) => {
    const link = document.createElement('a');
    link.href = emojiUrl;
    const sanitizedPrompt = prompt.substring(0, 30).replace(/[^a-z0-9]/gi, '_').toLowerCase();
    link.download = `emoji_ai_${sanitizedPrompt || 'generated'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Your Favorites
        </h1>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          A curated collection of your best emoji creations.
        </p>
      </header>

      <main className="bg-white dark:bg-white/5 backdrop-blur-lg border border-slate-200 dark:border-white/10 shadow-2xl rounded-xl p-4 sm:p-6">
        {favorites.length === 0 ? (
          <div className="text-center text-slate-500 dark:text-slate-400 py-24">
            <StarIcon className="w-16 h-16 mx-auto text-slate-400 dark:text-slate-500" />
            <p className="mt-4 text-lg font-semibold">No favorites yet</p>
            <p className="text-sm mt-1">Click the star on an emoji to save it here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {favorites.map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col space-y-2 text-left"
              >
                <div 
                  className="w-full aspect-square rounded-md overflow-hidden ring-1 ring-slate-200 dark:ring-white/10 shadow-lg"
                  style={checkerboardStyle}
                >
                  <img
                    src={item.emojiUrl}
                    alt={item.prompt}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
                    <button
                      onClick={() => handleDownload(item.emojiUrl, item.prompt)}
                      className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                      aria-label="Download"
                    >
                      <ArrowDownTrayIcon className="w-6 h-6" />
                    </button>
                    <button
                      onClick={() => onToggleFavorite(item)}
                      className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                      aria-label="Remove from favorites"
                    >
                      <StarIcon className="w-6 h-6 text-amber-400" />
                    </button>
                  </div>
                </div>
                 <div className="flex-1">
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug line-clamp-2">
                    {item.prompt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};