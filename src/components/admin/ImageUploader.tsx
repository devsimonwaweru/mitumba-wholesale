import { useState, useRef } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';

interface ImageUploaderProps {
  onUpload: (url: string) => void;
  currentImage?: string;
  label?: string;
}

const ImageUploader = ({ onUpload, currentImage, label }: ImageUploaderProps) => {
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  const uploadFile = async (file: File) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);

    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await res.json();
      
      if (data.secure_url) {
        onUpload(data.secure_url); // Pass URL back to parent
      } else {
        throw new Error('Upload failed');
      }
    } catch (error) {
      console.error(error);
      alert('Failed to upload image. Check console for details.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  };

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  return (
    <div className="w-full">
      {label && <p className="text-text-secondary text-xs mb-2">{label}</p>}
      
      {/* If image exists, show preview */}
      {currentImage ? (
        <div className="relative w-full h-32 rounded-lg overflow-hidden border border-border-subtle bg-bg-primary">
          <img 
            src={currentImage} 
            alt="Uploaded" 
            className="w-full h-full object-cover"
          />
          <button 
            type="button"
            onClick={() => onUpload('')} // Clear image
            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        /* Upload Area */
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`
            relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors
            ${dragActive ? 'border-gold bg-gold/5' : 'border-border-subtle hover:border-gold hover:bg-bg-surface'}
          `}
        >
          {loading ? (
            <div className="flex flex-col items-center text-text-secondary">
              <Loader2 className="animate-spin mb-2" size={24} />
              <span className="text-xs">Uploading...</span>
            </div>
          ) : (
            <div className="flex flex-col items-center text-text-secondary">
              <Upload size={24} className="mb-2" />
              <p className="text-xs text-center px-4">
                <span className="font-semibold text-gold">Click to upload</span> or drag & drop
              </p>
              <p className="text-[10px] text-text-secondary mt-1">PNG, JPG, WEBP</p>
            </div>
          )}
        </div>
      )}

      {/* Hidden Input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
};

export default ImageUploader;