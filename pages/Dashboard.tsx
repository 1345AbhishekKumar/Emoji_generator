import React, { useState, useCallback } from 'react';
import { generateEmoji } from '../services/geminiService';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { SparklesIcon, ArrowDownTrayIcon, StarIcon, StarIconOutline } from '../components/Icons';
import type { HistoryItem } from '../App';

interface DashboardProps {
  history: HistoryItem[];
  favorites: HistoryItem[];
  onEmojiGenerated: (item: HistoryItem) => void;
  onToggleFavorite: (item: HistoryItem) => void;
}

type Style = "3D Render" | "Flat" | "Pixel Art" | "Sticker" | "Claymation" | "Gradient";
type Strength = "Subtle" | "Balanced" | "Strong";

export const Dashboard: React.FC<DashboardProps> = ({ history, favorites, onEmojiGenerated, onToggleFavorite }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [style, setStyle] = useState<Style>('3D Render');
  const [strength, setStrength] = useState<Strength>('Balanced');
  
  const [latestEmoji, setLatestEmoji] = useState<HistoryItem | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please describe the emoji you want to create.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setLatestEmoji(null);

    try {
      const base64Image = await generateEmoji(prompt, style, strength);
      const newEmojiUrl = `data:image/png;base64,${base64Image}`;
      const newHistoryItem: HistoryItem = {
          id: `emoji-${Date.now()}`,
          prompt,
          emojiUrl: newEmojiUrl,
          style,
      };
      setLatestEmoji(newHistoryItem);
      onEmojiGenerated(newHistoryItem);
    } catch (err) {
      console.error('Error generating emoji:', err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate emoji: ${errorMessage}.`);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, style, strength, onEmojiGenerated]);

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
    backgroundSize: '20px 20px',
    backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
  };

  const isLatestFavorited = latestEmoji ? favorites.some(fav => fav.id === latestEmoji.id) : false;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
      {/* Left Panel: Generator */}
      <div className="lg:col-span-2 bg-white dark:bg-white/5 backdrop-blur-lg border border-slate-200 dark:border-white/10 shadow-2xl rounded-xl p-6 space-y-6 sticky top-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Create your Emoji</h2>
        
        <div>
          <label htmlFor="prompt-input" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
            1. Describe your emoji
          </label>
          <textarea
            id="prompt-input"
            rows={4}
            className="w-full p-3 bg-slate-100 dark:bg-slate-900/50 border border-slate-300 dark:border-white/20 rounded-lg shadow-sm focus:ring-2 focus:ring-violet-500 transition-colors text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-400 resize-none"
            placeholder="e.g., A happy cat wearing a tiny crown"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isLoading}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="style-select" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
                2. Choose a style
              </label>
              <select
                id="style-select"
                value={style}
                onChange={(e) => setStyle(e.target.value as Style)}
                disabled={isLoading}
                className="w-full p-3 bg-slate-100 dark:bg-slate-900/50 border border-slate-300 dark:border-white/20 rounded-lg shadow-sm focus:ring-2 focus:ring-violet-500 transition-colors text-slate-800 dark:text-slate-100"
              >
                <option>3D Render</option>
                <option>Flat</option>
                <option>Pixel Art</option>
                <option>Sticker</option>
                <option>Claymation</option>
                <option>Gradient</option>
              </select>
            </div>
            <div>
              <label htmlFor="strength-select" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">
                3. Style Strength
              </label>
              <select
                id="strength-select"
                value={strength}
                onChange={(e) => setStrength(e.target.value as Strength)}
                disabled={isLoading}
                className="w-full p-3 bg-slate-100 dark:bg-slate-900/50 border border-slate-300 dark:border-white/20 rounded-lg shadow-sm focus:ring-2 focus:ring-violet-500 transition-colors text-slate-800 dark:text-slate-100"
              >
                <option>Subtle</option>
                <option>Balanced</option>
                <option>Strong</option>
              </select>
            </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt.trim()}
          className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-lg text-white bg-violet-600 hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-100 dark:focus:ring-offset-slate-800 focus:ring-violet-500 disabled:bg-slate-400 dark:disabled:bg-slate-500 disabled:cursor-not-allowed transition-transform transform active:scale-95"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            <>
              <SparklesIcon className="w-5 h-5 mr-2" />
              Generate
            </>
          )}
        </button>
        {error && !isLoading && <ErrorMessage message={error} />}
      </div>

      {/* Right Panel: Gallery */}
      <div className="lg:col-span-3 space-y-8">
        <div className="bg-white dark:bg-white/5 backdrop-blur-lg border border-slate-200 dark:border-white/10 shadow-2xl rounded-xl min-h-[30rem] flex flex-col items-center justify-center p-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 self-start">Your Latest Creation</h3>
            {isLoading && <LoadingSpinner />}
            {!isLoading && !latestEmoji && (
                 <div className="text-center text-slate-500 dark:text-slate-400">
                    <SparklesIcon className="w-16 h-16 mx-auto text-slate-400 dark:text-slate-500" />
                    <p className="mt-4 text-lg font-semibold">Ready to create?</p>
                    <p className="text-sm mt-1">Your generated emoji will appear here.</p>
                </div>
            )}
            {latestEmoji && (
                <div className="w-full flex flex-col items-center animate-bounce-in">
                    <div 
                        className="w-full max-w-sm aspect-square rounded-lg shadow-lg"
                        style={checkerboardStyle}
                    >
                        <img src={latestEmoji.emojiUrl} alt={latestEmoji.prompt} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex items-center space-x-3 mt-6">
                        <button onClick={() => handleDownload(latestEmoji.emojiUrl, latestEmoji.prompt)} className="flex items-center space-x-2 px-5 py-2.5 text-sm font-medium rounded-lg shadow-md text-white bg-green-600 hover:bg-green-700 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/40 hover:-translate-y-0.5 transform">
                            <ArrowDownTrayIcon className="w-5 h-5"/>
                            <span>Download</span>
                        </button>
                         <button 
                            onClick={() => onToggleFavorite(latestEmoji)}
                            className={`flex items-center space-x-2 px-5 py-2.5 text-sm font-medium rounded-lg shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 transform ${
                                isLatestFavorited 
                                ? 'bg-amber-500 text-white hover:bg-amber-600 hover:shadow-amber-500/40' 
                                : 'text-slate-600 dark:text-slate-200 bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 hover:shadow-amber-400/40'
                            }`}
                         >
                            {isLatestFavorited ? <StarIcon className="w-5 h-5"/> : <StarIconOutline className="w-5 h-5"/>}
                            <span>{isLatestFavorited ? 'Favorited' : 'Favorite'}</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
        
        {history.length > 0 && (
             <div className="bg-white dark:bg-white/5 backdrop-blur-lg border border-slate-200 dark:border-white/10 shadow-2xl rounded-xl p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Recent Generations</h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                    {history.slice(0, 8).map(item => {
                         const isFavorited = favorites.some(fav => fav.id === item.id);
                         return (
                            <div key={item.id} className="group aspect-square rounded-lg overflow-hidden relative" style={checkerboardStyle}>
                                <img src={item.emojiUrl} alt={item.prompt} className="w-full h-full object-contain transition-transform duration-300 ease-in-out group-hover:scale-105"/>
                                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2 text-center">
                                  <p className="text-xs text-white line-clamp-3 mb-2 flex-1">{item.prompt}</p>
                                  <button
                                    onClick={() => onToggleFavorite(item)}
                                    className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
                                    aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
                                  >
                                    {isFavorited ? <StarIcon className="w-5 h-5 text-amber-400" /> : <StarIconOutline className="w-5 h-5 text-white" />}
                                  </button>
                                </div>
                            </div>
                         );
                    })}
                </div>
             </div>
        )}
      </div>
    </div>
  );
};