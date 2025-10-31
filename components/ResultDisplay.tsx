import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface ResultDisplayProps {
  editedImage: string | null;
  isLoading: boolean;
  error: string | null;
  originalFileName?: string;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-gray-400">
    <svg className="animate-spin h-10 w-10 text-pink-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <p className="text-lg">AI is working its magic...</p>
    <p className="text-sm text-gray-500">This can take a moment.</p>
  </div>
);

const Placeholder: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-gray-400">
    <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center mb-4">
      <SparklesIcon />
    </div>
    <p className="text-lg font-semibold">Your edited image will appear here</p>
    <p className="text-sm text-gray-500">Upload an image and provide a prompt to start.</p>
  </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
    <div className="flex flex-col items-center justify-center h-full text-red-400 p-4 bg-red-900/20 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-center font-semibold">Oops! Something went wrong.</p>
        <p className="text-center text-sm">{message}</p>
    </div>
);


const ResultDisplay: React.FC<ResultDisplayProps> = ({ editedImage, isLoading, error, originalFileName }) => {
  const handleDownload = () => {
    if (!editedImage) return;

    const link = document.createElement('a');
    link.href = editedImage;

    const name = originalFileName ? originalFileName.split('.').slice(0, -1).join('.') : 'image';
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    link.download = `edited-${name}-${timestamp}.png`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full min-h-[20rem] md:h-full bg-gray-700/50 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center p-4">
      {isLoading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorDisplay message={error} />
      ) : editedImage ? (
         <div className="flex flex-col items-center justify-center gap-4 w-full h-full">
            <div className="flex-1 min-h-0 flex items-center justify-center">
                 <img src={editedImage} alt="Edited result" className="max-w-full max-h-full object-contain rounded-md" />
            </div>
            <button
                onClick={handleDownload}
                className="flex-shrink-0 flex items-center justify-center gap-2 bg-pink-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-pink-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-300"
            >
                <DownloadIcon />
                Download
            </button>
        </div>
      ) : (
        <Placeholder />
      )}
    </div>
  );
};

export default ResultDisplay;