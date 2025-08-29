
import React, { useState, useCallback, useEffect } from 'react';
import { generateEmoji } from './services/geminiService';
import { TextInputSection } from './components/TextInputSection';
import { ImageInputSection } from './components/ImageInputSection';
import { EmojiDisplay } from './components/EmojiDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { DeveloperGuide } from './components/DeveloperGuide';
import { HistoryDrawer } from './components/HistoryDrawer';
import { SparklesIcon, PhotoIcon, PencilSquareIcon, CloudArrowUpIcon, CodeBracketIcon, ClockIcon } from './components/Icons';

type ActiveMode = 'text' | 'image';
export type HistoryItem = {
  prompt: string;
  emojiUrl: string;
};

const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<ActiveMode>('text');
  const [textPrompt, setTextPrompt] = useState<string>('');
  const [imageBasedPrompt, setImageBasedPrompt] = useState<string>('');
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null);
  
  const [generatedEmojiUrl, setGeneratedEmojiUrl] = useState<string | null>(null);
  const [lastUsedPrompt, setLastUsedPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [apiKeyMissing, setApiKeyMissing] = useState<boolean>(false);
  
  const [showDevGuide, setShowDevGuide] = useState<boolean>(false);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    if (!process.env.API_KEY) {
      setApiKeyMissing(true);
      setError("Gemini API Key is not configured. Please set the API_KEY environment variable for this application to work.");
    }
    // Load history from localStorage on initial render
    try {
      const storedHistory = localStorage.getItem('emojiHistory');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error("Failed to load history from localStorage", error);
      // Corrupted data, clear it
      localStorage.removeItem('emojiHistory');
    }
  }, []);

  const handleGenerateEmoji = useCallback(async () => {
    if (apiKeyMissing) return;

    const currentPrompt = activeMode === 'text' ? textPrompt : imageBasedPrompt;
    if (!currentPrompt.trim()) {
      setError('Please enter a prompt to generate an emoji.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedEmojiUrl(null);

    try {
      const base64Image = await generateEmoji(currentPrompt);
      const newEmojiUrl = `data:image/png;base64,${base64Image}`;
      setGeneratedEmojiUrl(newEmojiUrl);
      setLastUsedPrompt(currentPrompt);

      // Add to history
      const newHistoryItem: HistoryItem = { prompt: currentPrompt, emojiUrl: newEmojiUrl };
      setHistory(prevHistory => {
        // Avoid adding duplicates
        const filteredHistory = prevHistory.filter(item => item.prompt !== newHistoryItem.prompt);
        const updatedHistory = [newHistoryItem, ...filteredHistory].slice(0, 10); // Keep last 10
        try {
          localStorage.setItem('emojiHistory', JSON.stringify(updatedHistory));
        } catch (error) {
          console.error("Failed to save history to localStorage", error);
        }
        return updatedHistory;
      });

    } catch (err) {
      console.error('Error generating emoji:', err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to generate emoji: ${errorMessage}. Check console for details.`);
    } finally {
      setIsLoading(false);
    }
  }, [activeMode, textPrompt, imageBasedPrompt, apiKeyMissing]);

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setGeneratedEmojiUrl(item.emojiUrl);
    setLastUsedPrompt(item.prompt);
    setError(null);
    setIsLoading(false);
    setShowHistory(false);
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear your emoji history? This cannot be undone.")) {
      setHistory([]);
      try {
        localStorage.removeItem('emojiHistory');
      } catch (error) {
        console.error("Failed to clear history from localStorage", error);
      }
      setShowHistory(false);
    }
  };

  const ModeButton: React.FC<{ mode: ActiveMode; label: string; icon: React.ReactNode }> = ({ mode, label, icon }) => (
    <button
      onClick={() => setActiveMode(mode)}
      className={`flex-1 sm:flex-none flex items-center justify-center space-x-2 px-4 py-3 rounded-lg transition-all duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-opacity-75
        ${activeMode === mode ? 'bg-teal-600 text-white shadow-lg' : 'bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white'}`}
      aria-pressed={activeMode === mode}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );

  const toggleDevGuide = () => setShowDevGuide(prev => !prev);
  const toggleHistory = () => setShowHistory(prev => !prev);
  
  if (apiKeyMissing && error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-900">
        <div className="bg-slate-800 p-8 rounded-lg shadow-2xl max-w-md w-full text-center">
            <CloudArrowUpIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-red-400 mb-2">Configuration Error</h1>
            <ErrorMessage message={error} />
            <p className="text-sm text-slate-400 mt-4">Please ensure the <code>API_KEY</code> environment variable is correctly set up for this application to function.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 md:p-8 bg-gradient-to-br from-slate-900 to-slate-800">
      <header className="w-full max-w-3xl mb-8 text-center">
        <div className="inline-flex items-center space-x-3 bg-clip-text text-transparent bg-gradient-to-r from-teal-400 via-cyan-400 to-sky-400 p-2">
          <SparklesIcon className="w-10 h-10 sm:w-12 sm:h-12 text-teal-400" />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">
            AI Emoji Creator
          </h1>
        </div>
        <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
          Craft unique, high-resolution emojis with transparent backgrounds using the power of AI. Describe your vision or get inspired by an image!
        </p>
      </header>

      <main className="w-full max-w-3xl bg-slate-800 shadow-2xl rounded-xl p-6 sm:p-8">
        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
          <ModeButton mode="text" label="From Text" icon={<PencilSquareIcon className="w-5 h-5" />} />
          <ModeButton mode="image" label="From Image Idea" icon={<PhotoIcon className="w-5 h-5" />} />
        </div>

        {activeMode === 'text' ? (
          <TextInputSection
            prompt={textPrompt}
            setPrompt={setTextPrompt}
            onSubmit={handleGenerateEmoji}
            isLoading={isLoading}
          />
        ) : (
          <ImageInputSection
            prompt={imageBasedPrompt}
            setPrompt={setImageBasedPrompt}
            imagePreview={uploadedImagePreview}
            setImagePreview={setUploadedImagePreview}
            onSubmit={handleGenerateEmoji}
            isLoading={isLoading}
          />
        )}

        {isLoading && <LoadingSpinner />}
        {error && !isLoading && <ErrorMessage message={error} />}
        
        {generatedEmojiUrl && !isLoading && !error && (
          <EmojiDisplay emojiUrl={generatedEmojiUrl} promptUsed={lastUsedPrompt} />
        )}
      </main>

      <footer className="mt-12 text-center text-slate-500 text-xs w-full max-w-3xl px-4">
        <p>&copy; {new Date().getFullYear()} AI Emoji Creator. Powered by Gemini.</p>
        <div className="mt-3 flex justify-center items-center space-x-6">
          <button
            onClick={toggleHistory}
            className="inline-flex items-center space-x-2 text-slate-400 hover:text-teal-400 transition-colors text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
            aria-haspopup="dialog"
            aria-expanded={showHistory}
            aria-controls="history-drawer"
          >
            <ClockIcon className="w-5 h-5" />
            <span>History</span>
          </button>
          <button
            onClick={toggleDevGuide}
            className="inline-flex items-center space-x-2 text-slate-400 hover:text-teal-400 transition-colors text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
            aria-haspopup="dialog"
            aria-expanded={showDevGuide}
            aria-controls="developer-guide-modal"
          >
            <CodeBracketIcon className="w-5 h-5" />
            <span>For Developers</span>
          </button>
        </div>
      </footer>
      <HistoryDrawer 
        isOpen={showHistory}
        onClose={toggleHistory}
        history={history}
        onSelect={handleSelectHistoryItem}
        onClear={handleClearHistory}
      />
      {showDevGuide && <DeveloperGuide onClose={toggleDevGuide} />}
    </div>
  );
};

export default App;
