import React from 'react';
import { SparklesIcon } from './icons';

interface GenerateButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled: boolean;
}

export const GenerateButton: React.FC<GenerateButtonProps> = ({ onClick, isLoading, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center gap-3 px-12 py-4 font-semibold text-lg text-white rounded-full
        transition-all duration-300 ease-in-out
        shadow-lg hover:shadow-xl
        focus:outline-none focus:ring-4 focus:ring-blue-300
        bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700
        disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-lg disabled:from-blue-500 disabled:to-blue-600
      `}
    >
      {isLoading ? (
        <>
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          <span>Generating...</span>
        </>
      ) : (
        <>
          <SparklesIcon className="w-6 h-6" />
          Generate
        </>
      )}
    </button>
  );
};
