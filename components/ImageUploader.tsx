import React, { useState, useCallback, DragEvent } from 'react';
import { UploadCloudIcon } from './icons';

interface ImageUploaderProps {
  title: string;
  onImageUpload: (file: File | null) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ title, onImageUpload }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleFileChange = (file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      onImageUpload(null);
      setPreview(null);
    }
  };

  const handleDragEnter = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const handleDragLeave = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const handleDragOver = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="bg-white/50 backdrop-blur-xl border border-gray-200/80 rounded-2xl shadow-sm p-6 flex flex-col items-center justify-center text-center transition-all duration-300 h-full">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">{title}</h3>
      <label
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`w-full h-64 border-2 border-dashed rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'}`}
      >
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
        />
        {preview ? (
          <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-xl p-2" />
        ) : (
          <div className="text-gray-500 flex flex-col items-center">
            <UploadCloudIcon className="w-12 h-12 mb-2" />
            <span className="font-medium">Drag & drop or click to upload</span>
            <span className="text-sm">PNG, JPG, GIF up to 10MB</span>
          </div>
        )}
      </label>
    </div>
  );
};
