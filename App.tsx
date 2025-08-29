
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './pages/Dashboard';
import { HistoryView } from './pages/HistoryView';
import { FavoritesView } from './pages/FavoritesView';
import { SettingsView } from './pages/SettingsView';
import { CloudArrowUpIcon } from './components/Icons';
import { ErrorMessage } from './components/ErrorMessage';

export type View = 'dashboard' | 'history' | 'favorites' | 'settings';

export type HistoryItem = {
  id: string;
  prompt: string;
  emojiUrl: string;
  style: string;
};

const App: React.FC = () => {
  const [view, setView] = useState<View>('dashboard');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [favorites, setFavorites] = useState<HistoryItem[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const storedTheme = typeof window !== 'undefined' ? localStorage.getItem('theme') : null;
    if (storedTheme) {
      return storedTheme as 'light' | 'dark';
    }
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });
  const [apiKeyMissing, setApiKeyMissing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Effect for theme management
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Effect for loading data and checking API Key
  useEffect(() => {
    if (!process.env.API_KEY) {
      setApiKeyMissing(true);
      setError("Gemini API Key is not configured. Please set the API_KEY environment variable for this application to work.");
    }
    try {
      const storedHistory = localStorage.getItem('emojiHistory');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
      const storedFavorites = localStorage.getItem('emojiFavorites');
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (e) {
      console.error("Failed to load or parse data from localStorage", e);
      localStorage.removeItem('emojiHistory');
      localStorage.removeItem('emojiFavorites');
    }
  }, []);

  const handleAddHistory = (item: HistoryItem) => {
    setHistory(prevHistory => {
      const filteredHistory = prevHistory.filter(h => h.id !== item.id);
      const updatedHistory = [item, ...filteredHistory].slice(0, 50); // Store up to 50
      try {
        localStorage.setItem('emojiHistory', JSON.stringify(updatedHistory));
      } catch (e) {
        console.error("Failed to save history to localStorage", e);
      }
      return updatedHistory;
    });
  };

  const handleToggleFavorite = (item: HistoryItem) => {
    setFavorites(prevFavorites => {
      const isFavorited = prevFavorites.some(fav => fav.id === item.id);
      let updatedFavorites;
      if (isFavorited) {
        updatedFavorites = prevFavorites.filter(fav => fav.id !== item.id);
      } else {
        const itemWithoutFavStatus = { ...item };
        updatedFavorites = [itemWithoutFavStatus, ...prevFavorites.filter(fav => fav.id !== item.id)];
      }
      try {
        localStorage.setItem('emojiFavorites', JSON.stringify(updatedFavorites));
      } catch (e) {
        console.error("Failed to save favorites to localStorage", e);
      }
      return updatedFavorites;
    });
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear your emoji history? This cannot be undone.")) {
      setHistory([]);
      try {
        localStorage.removeItem('emojiHistory');
      } catch (e) {
        console.error("Failed to clear history from localStorage", e);
      }
    }
  };
  
  const handleClearFavorites = () => {
    if (window.confirm("Are you sure you want to clear all your favorites? This cannot be undone.")) {
      setFavorites([]);
      try {
        localStorage.removeItem('emojiFavorites');
      } catch (e) {
        console.error("Failed to clear favorites from localStorage", e);
      }
    }
  };

  if (apiKeyMissing && error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-[#0B0F19]">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-2xl max-w-md w-full text-center">
            <CloudArrowUpIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-2">Configuration Error</h1>
            <ErrorMessage message={error} />
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-4">Please ensure the <code>API_KEY</code> environment variable is correctly set up for this application to function.</p>
        </div>
      </div>
    );
  }

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <Dashboard history={history} favorites={favorites} onEmojiGenerated={handleAddHistory} onToggleFavorite={handleToggleFavorite} />;
      case 'history':
        return <HistoryView history={history} favorites={favorites} onClear={handleClearHistory} onToggleFavorite={handleToggleFavorite} />;
      case 'favorites':
        return <FavoritesView favorites={favorites} onToggleFavorite={handleToggleFavorite} />;
      case 'settings':
        return <SettingsView theme={theme} setTheme={setTheme} onClearHistory={handleClearHistory} onClearFavorites={handleClearFavorites} />;
      default:
        return <Dashboard history={history} favorites={favorites} onEmojiGenerated={handleAddHistory} onToggleFavorite={handleToggleFavorite} />;
    }
  };

  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar activeView={view} setView={setView} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;
