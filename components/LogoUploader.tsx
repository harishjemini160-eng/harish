
import React, { useRef } from 'react';
import { UploadIcon } from './Icons';

interface LogoUploaderProps {
  onLogoChange: (file: File | null) => void;
  logoPreview: string;
}

const LogoUploader: React.FC<LogoUploaderProps> = ({ onLogoChange, logoPreview }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    onLogoChange(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0] || null;
    if (file && file.type.startsWith('image/')) {
      onLogoChange(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      className="border-2 border-dashed border-gray-600 rounded-xl p-6 text-center cursor-pointer transition-colors duration-300 hover:border-cyan-500 hover:bg-gray-700/50"
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
      />
      {logoPreview ? (
        <div className="flex flex-col items-center">
          <img src={logoPreview} alt="Logo Preview" className="max-h-32 rounded-lg mb-4 object-contain" />
          <p className="text-gray-300">Logo selected. Click or drag to replace.</p>
        </div>
      ) : (
        <div className="flex flex-col items-center text-gray-400">
          <UploadIcon />
          <p className="mt-2 font-semibold text-gray-300">Click to upload or drag & drop</p>
          <p className="text-sm">PNG, JPG, or WEBP</p>
        </div>
      )}
    </div>
  );
};

export default LogoUploader;
