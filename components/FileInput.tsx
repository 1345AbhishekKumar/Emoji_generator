
import React, { useCallback, useState } from 'react';
import { ArrowUpTrayIcon } from './Icons';

interface FileInputProps {
  onChange: (file: File | null, previewUrl: string | null) => void;
  label?: string;
  disabled?: boolean;
}

export const FileInput: React.FC<FileInputProps> = ({ onChange, label = "Upload a file", disabled = false }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (files: FileList | null) => {
    if (files && files[0]) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          onChange(file, reader.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        // Handle non-image file type if necessary, or clear
        onChange(null, null); 
        alert("Please upload an image file (e.g., PNG, JPG, GIF).");
      }
    } else {
      onChange(null, null);
    }
  };

  const onDragEnter = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragging(true);
  }, [disabled]);

  const onDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragging(false);
  }, [disabled]);

  const onDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
     if (!disabled) setIsDragging(true); // Keep highlighting
  }, [disabled]);

  const onDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileChange(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  }, [disabled, handleFileChange]);


  return (
    <label
      htmlFor="file-upload"
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={onDrop}
      className={`
        flex flex-col items-center justify-center w-full h-32 px-4 transition 
        bg-slate-700 border-2 border-slate-600 border-dashed rounded-md cursor-pointer 
        hover:border-teal-500 hover:bg-slate-600
        ${isDragging ? 'border-teal-500 bg-slate-600 ring-2 ring-teal-400' : ''}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
        <ArrowUpTrayIcon className={`w-10 h-10 mb-3 ${isDragging ? 'text-teal-400' : 'text-slate-400'}`} />
        <p className={`mb-2 text-sm ${isDragging ? 'text-teal-300' : 'text-slate-400'}`}>
          <span className="font-semibold">{label}</span>
        </p>
        <p className={`text-xs ${isDragging ? 'text-teal-400' : 'text-slate-500'}`}>PNG, JPG, GIF up to 10MB</p>
      </div>
      <input 
        id="file-upload" 
        type="file" 
        className="hidden" 
        accept="image/png, image/jpeg, image/gif"
        onChange={(e) => handleFileChange(e.target.files)}
        disabled={disabled}
      />
    </label>
  );
};
