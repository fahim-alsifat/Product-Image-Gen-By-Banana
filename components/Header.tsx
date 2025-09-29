import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="py-6 px-4 sm:px-6 lg:px-8 border-b border-gray-200/80">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-yellow-400 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m12 3-1.45 1.45-2.83-2.83L6.3 3l-1.45-1.45-2.83 2.83L3.4 6.3l1.45 1.45 2.83-2.83L9.1 3.48l1.45 1.45L12 3zM3 12l1.45-1.45 2.83 2.83L6.3 12l-1.45 1.45 2.83 2.83L9.1 14.88l1.45-1.45L12 12z" />
                    <path d="M21 12a9 9 0 1 1-9-9" />
                </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">AI Product Stylizer</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
          </span>
          <span className="text-sm font-medium text-gray-600">API Ready</span>
        </div>
      </div>
    </header>
  );
};
