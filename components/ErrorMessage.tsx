
import React from 'react';
import { ExclamationTriangleIcon } from './Icons';

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  if (!message) return null;
  return (
    <div className="my-6 p-4 bg-red-800/30 border border-red-700 text-red-300 rounded-lg shadow-md flex items-start space-x-3">
      <ExclamationTriangleIcon className="h-6 w-6 text-red-400 flex-shrink-0 mt-0.5" />
      <div>
        <h4 className="font-semibold text-red-300">Oops! Something went wrong.</h4>
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
};
