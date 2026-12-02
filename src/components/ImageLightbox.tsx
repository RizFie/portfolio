import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { LightboxImage } from '../types';

interface ImageLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({ image, onClose }) => {
  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
    >
      <div
        className="relative max-w-6xl w-full flex flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="self-end h-10 w-10 rounded-xl border border-slate-700 bg-slate-900/90 flex items-center justify-center text-slate-300 hover:text-white hover:border-slate-500 transition-colors shadow-lg"
          aria-label="Close image preview"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="w-full flex justify-center">
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[82vh] max-w-full w-auto object-contain rounded-xl border border-slate-700/80 shadow-2xl bg-[#07090d]"
          />
        </div>

        {image.caption && (
          <div className="px-4 py-2 rounded-lg bg-slate-900/90 border border-slate-800 text-xs sm:text-sm text-slate-200 text-center">
            {image.caption}
          </div>
        )}
      </div>
    </div>
  );
};
