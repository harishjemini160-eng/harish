
import React from 'react';
import { AppError, GeneratedImage } from '../types';
import { DownloadIcon, ImageIcon } from './Icons';

interface MockupDisplayProps {
  generatedImage: GeneratedImage | null;
  isLoading: boolean;
  error: AppError | null;
}

const MockupDisplay: React.FC<MockupDisplayProps> = ({ generatedImage, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full">
          <svg className="animate-spin h-10 w-10 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-4 text-lg text-gray-300">Generating your mockup...</p>
          <p className="text-sm text-gray-500">This may take a moment.</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center h-full text-center bg-red-900/20 border border-red-500/50 rounded-lg p-4">
          <p className="text-red-400">{error.message}</p>
        </div>
      );
    }

    if (generatedImage) {
      return (
        <div className="flex flex-col items-center space-y-4">
          <div className="w-full aspect-square bg-gray-900 rounded-lg overflow-hidden shadow-inner">
            <img src={generatedImage.src} alt="Generated Mockup" className="w-full h-full object-contain" />
          </div>
          <a
            href={generatedImage.src}
            download={generatedImage.filename}
            className="w-full max-w-xs inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-green-500"
          >
            <DownloadIcon />
            Export Image
          </a>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 text-center">
        <ImageIcon />
        <p className="mt-4 text-lg">Your generated mockup will appear here.</p>
        <p className="text-sm">Upload a logo and provide a description to start.</p>
      </div>
    );
  };

  return (
    <div className="w-full h-full min-h-[400px] flex-grow flex items-center justify-center bg-gray-800/50 rounded-lg p-4">
      {renderContent()}
    </div>
  );
};

export default MockupDisplay;
