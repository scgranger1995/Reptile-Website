import React, { useState, useEffect } from 'react';

interface ImageUrlFieldProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

const ImageUrlField: React.FC<ImageUrlFieldProps> = ({
  value,
  onChange,
  label = 'Image URL',
}) => {
  const [imageStatus, setImageStatus] = useState<
    'idle' | 'loading' | 'loaded' | 'error'
  >('idle');

  useEffect(() => {
    if (!value || value.trim().length === 0) {
      setImageStatus('idle');
      return;
    }

    // Validate URL first
    try {
      new URL(value);
    } catch {
      setImageStatus('error');
      return;
    }

    setImageStatus('loading');

    const img = new Image();
    img.onload = () => setImageStatus('loaded');
    img.onerror = () => setImageStatus('error');
    img.src = value;

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [value]);

  return (
    <div>
      <label className="block text-sm font-medium text-white mb-2">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="https://example.com/image.jpg"
        className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
      />

      {/* Preview Area */}
      {value && value.trim().length > 0 && (
        <div className="mt-3 rounded-lg border border-stone-700 overflow-hidden bg-[#112112]">
          {imageStatus === 'loading' && (
            <div className="flex items-center justify-center py-12 text-stone-400">
              <span className="material-symbols-outlined text-2xl animate-spin mr-2">
                progress_activity
              </span>
              Loading preview...
            </div>
          )}

          {imageStatus === 'loaded' && (
            <img
              src={value}
              alt="Preview"
              className="w-full max-h-64 object-cover"
            />
          )}

          {imageStatus === 'error' && (
            <div className="flex items-center justify-center py-8 text-red-400">
              <span className="material-symbols-outlined text-2xl mr-2">
                broken_image
              </span>
              <span className="text-sm">
                Failed to load image. Check the URL.
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ImageUrlField;
