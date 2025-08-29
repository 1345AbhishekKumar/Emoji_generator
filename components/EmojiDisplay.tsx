
import React from 'react';
import { ArrowDownTrayIcon, DocumentTextIcon } from './Icons';

interface EmojiDisplayProps {
  emojiUrl: string;
  promptUsed: string;
}

export const EmojiDisplay: React.FC<EmojiDisplayProps> = ({ emojiUrl, promptUsed }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = emojiUrl;
    // Sanitize prompt for filename
    const sanitizedPrompt = promptUsed.substring(0, 30).replace(/[^a-z0-9]/gi, '_').toLowerCase();
    link.download = `ai_emoji_${sanitizedPrompt || 'generated'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="mt-8 p-6 bg-slate-700 rounded-xl shadow-lg">
      <h3 className="text-xl font-semibold text-teal-400 mb-4 text-center">Your AI Emoji!</h3>
      <div className="flex flex-col items-center space-y-6">
        <div className="bg-gradient-to-br from-slate-600 to-slate-800 p-1 rounded-lg shadow-md aspect-square w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center overflow-hidden">
          {/* Transparent background pattern */}
          <div 
            className="w-full h-full bg-cover"
            style={{ 
              backgroundImage: `
                linear-gradient(45deg, #334155 25%, transparent 25%), 
                linear-gradient(-45deg, #334155 25%, transparent 25%),
                linear-gradient(45deg, transparent 75%, #334155 75%),
                linear-gradient(-45deg, transparent 75%, #334155 75%)`,
              backgroundSize: '20px 20px',
              backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
            }}
          >
            <img 
                src={emojiUrl} 
                alt="Generated Emoji" 
                className="w-full h-full object-contain" 
            />
          </div>
        </div>
        
        <button
          onClick={handleDownload}
          className="w-full max-w-xs flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-700 focus:ring-green-500 transition-colors"
        >
          <ArrowDownTrayIcon className="w-5 h-5 mr-2" />
          Download Emoji (PNG)
        </button>

        <div className="w-full max-w-md p-4 bg-slate-800 rounded-lg">
            <h4 className="text-sm font-medium text-slate-300 mb-1 flex items-center">
                <DocumentTextIcon className="w-4 h-4 mr-2 text-slate-400"/>
                Prompt Used:
            </h4>
            <p className="text-xs text-slate-400 italic break-words max-h-20 overflow-y-auto p-1 rounded bg-slate-900/50">
                {promptUsed}
            </p>
        </div>
      </div>
    </div>
  );
};
