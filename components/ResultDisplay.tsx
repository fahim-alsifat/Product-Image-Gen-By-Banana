import React from 'react';
import { GeneratedImage } from '../types';
import { DownloadIcon, SparklesIcon, AlertTriangleIcon, RefreshCwIcon } from './icons';

interface ResultDisplayProps {
  generatedImage: GeneratedImage | null;
  isLoading: boolean;
  error: string | null;
  onDownload: () => void;
  onRegenerate: () => void;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center space-y-3">
    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    <p className="text-gray-600 font-medium">Styling your image...</p>
    <p className="text-sm text-gray-500 animate-pulse">This can take a moment.</p>
  </div>
);

const Placeholder: React.FC = () => (
  <div className="flex flex-col items-center justify-center text-gray-400 space-y-3">
    <SparklesIcon className="w-16 h-16" />
    <h3 className="text-lg font-medium text-gray-600">Your styled image will appear here</h3>
    <p className="text-sm text-center">Upload your images and click "Generate"</p>
  </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex flex-col items-center justify-center text-red-500 space-y-3 p-4 bg-red-50 rounded-lg">
    <AlertTriangleIcon className="w-12 h-12" />
    <h3 className="font-semibold text-red-700">Generation Failed</h3>
    <p className="text-sm text-center text-red-600">{message}</p>
  </div>
);

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ generatedImage, isLoading, error, onDownload, onRegenerate }) => {
  return (
    <div className="bg-white/50 backdrop-blur-xl border border-gray-200/80 rounded-2xl shadow-sm p-6 flex flex-col h-full">
      <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">Generated Result</h3>
      <div className="flex-grow w-full aspect-square bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden">
        {isLoading ? <LoadingSpinner /> :
         error ? <ErrorDisplay message={error} /> :
         generatedImage ? <img src={generatedImage.url} alt="Generated" className="w-full h-full object-contain" /> :
         <Placeholder />}
      </div>
      {generatedImage && !isLoading && !error && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            onClick={onDownload}
            className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-blue-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-sm"
          >
            <DownloadIcon className="w-5 h-5" />
            Download
          </button>
          <button
            onClick={onRegenerate}
            className="flex items-center justify-center gap-2 w-full bg-gray-200 text-gray-700 font-semibold py-2.5 px-4 rounded-lg hover:bg-gray-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 shadow-sm"
          >
            <RefreshCwIcon className="w-5 h-5" />
            Regenerate
          </button>
        </div>
      )}
    </div>
  );
};
