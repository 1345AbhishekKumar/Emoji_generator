
import React from 'react';
import { FileInput } from './FileInput';
import { SparklesIcon } from './Icons';

interface ImageInputSectionProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  imagePreview: string | null;
  setImagePreview: (previewUrl: string | null) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export const ImageInputSection: React.FC<ImageInputSectionProps> = ({
  prompt,
  setPrompt,
  imagePreview,
  setImagePreview,
  onSubmit,
  isLoading,
}) => {
  const handleFileChange = (file: File | null, previewUrl: string | null) => {
    setImagePreview(previewUrl);
    if (file && !prompt) {
        // Prefill prompt slightly if image is uploaded and prompt is empty
        setPrompt(`An emoji inspired by the uploaded image of a ${file.name.split('.')[0] || 'subject'}. Style: `);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">
          Upload an image for inspiration (optional):
        </label>
        <FileInput 
            onChange={handleFileChange} 
            label="Click to upload or drag & drop"
            disabled={isLoading} 
        />
        {imagePreview && (
          <div className="mt-4 p-2 border border-slate-600 rounded-lg bg-slate-700 inline-block">
            <img src={imagePreview} alt="Image preview" className="max-h-40 max-w-full rounded" />
          </div>
        )}
      </div>

      <div>
        <label htmlFor="image-based-prompt" className="block text-sm font-medium text-slate-300 mb-1">
          Describe the emoji (you can reference your uploaded image):
        </label>
        <textarea
          id="image-based-prompt"
          rows={4}
          className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg shadow-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors text-slate-100 placeholder-slate-400 resize-none"
          placeholder="e.g., 'A cute emoji version of the uploaded dog, make it wink.', 'Stylized emoji of the uploaded flower, with vibrant colors.'"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={isLoading}
        />
        <p className="mt-1 text-xs text-slate-400">
            Note: The uploaded image is for your reference to help write the prompt. The AI will generate an emoji based on your textual description.
        </p>
      </div>

      <button
        onClick={onSubmit}
        disabled={isLoading || !prompt.trim()}
        className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-teal-500 disabled:bg-slate-500 disabled:cursor-not-allowed transition-colors"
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
            Generate Emoji
          </>
        )}
      </button>
    </div>
  );
};
