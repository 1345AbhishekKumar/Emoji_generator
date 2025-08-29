import React, { useEffect } from 'react';
import { HistoryItem } from '../App';
import { ClockIcon, TrashIcon, XMarkIcon } from './Icons';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({ isOpen, onClose, history, onSelect, onClear }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);
  
  const checkerboardStyle: React.CSSProperties = {
    backgroundImage: `
      linear-gradient(45deg, #334155 25%, transparent 25%), 
      linear-gradient(-45deg, #334155 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #334155 75%),
      linear-gradient(-45deg, transparent 75%, #334155 75%)`,
    backgroundSize: '10px 10px',
    backgroundPosition: '0 0, 0 5px, 5px -5px, -5px 0px'
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        id="history-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="history-drawer-title"
        className={`fixed top-0 right-0 bottom-0 w-full max-w-md bg-slate-800 shadow-2xl z-50 transform transition-transform ease-in-out duration-300 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <header className="flex items-center justify-between p-4 border-b border-slate-700 flex-shrink-0">
          <h2 id="history-drawer-title" className="text-xl font-semibold text-teal-400 flex items-center">
            <ClockIcon className="w-6 h-6 mr-2" />
            Generation History
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-full p-1"
            aria-label="Close history"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </header>

        <div className="flex-grow overflow-y-auto p-4">
          {history.length === 0 ? (
            <div className="text-center text-slate-400 mt-8">
              <p>Your generated emojis will appear here.</p>
              <p className="text-sm text-slate-500">Try creating one!</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {history.map((item, index) => (
                <li key={`${index}-${item.prompt.substring(0,10)}`}>
                  <button
                    onClick={() => onSelect(item)}
                    className="w-full flex items-start space-x-3 p-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 transition-colors text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                  >
                    <div 
                      className="w-12 h-12 rounded-md flex-shrink-0 overflow-hidden"
                      style={checkerboardStyle}
                    >
                      <img
                        src={item.emojiUrl}
                        alt="Generated emoji thumbnail"
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-slate-300 leading-snug line-clamp-3">
                        {item.prompt}
                      </p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="p-4 border-t border-slate-700 flex-shrink-0">
          <button
            onClick={onClear}
            disabled={history.length === 0}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-lg transition-colors text-sm font-medium bg-red-800/50 text-red-300 hover:bg-red-800/80 hover:text-red-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-red-800/50"
          >
            <TrashIcon className="w-5 h-5" />
            <span>Clear History</span>
          </button>
        </footer>
      </div>
    </>
  );
};
