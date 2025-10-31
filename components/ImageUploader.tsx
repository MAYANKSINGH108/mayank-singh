import React, { useState, useCallback } from 'react';
import { fileToBase64 } from '../utils/fileUtils';
import { UploadIcon } from './icons/UploadIcon';

interface OriginalImage {
  base64: string;
  mimeType: string;
  name: string;
}

interface ImageUploaderProps {
  setOriginalImage: (image: OriginalImage | null) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ setOriginalImage }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        return;
      }
      // Create a URL for preview
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);

      // Convert file to base64 for API
      const base64 = await fileToBase64(file);
      setOriginalImage({ base64, mimeType: file.type, name: file.name });
    }
  }, [setOriginalImage]);

  const handleDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
     if (file) {
        const fakeChangeEvent = {
            target: { files: [file] }
        } as unknown as React.ChangeEvent<HTMLInputElement>;
        handleFileChange(fakeChangeEvent);
     }
  }, [handleFileChange]);

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">
        1. Upload your image
      </label>
      <label 
        htmlFor="file-upload" 
        className="relative block w-full h-64 border-2 border-dashed border-gray-500 rounded-lg cursor-pointer hover:border-pink-500 transition-colors duration-200"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {previewUrl ? (
          <img src={previewUrl} alt="Preview" className="w-full h-full object-contain rounded-lg" />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <UploadIcon />
            <span className="mt-2 text-sm">Drag & drop or click to upload</span>
          </div>
        )}
        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*"/>
      </label>
    </div>
  );
};

export default ImageUploader;