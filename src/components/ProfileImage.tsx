import React, { useState } from 'react';
import { Camera, User } from 'lucide-react';

interface ProfileImageProps {
  shape?: 'square' | 'circle';
  className?: string;
}

export const ProfileImage: React.FC<ProfileImageProps> = ({
  shape = 'square',
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);
  const [currentShape, setCurrentShape] = useState<'square' | 'circle'>(shape);

  // Checks for profile image in public directory
  const imageSrc = '/profile.jpg';

  const isCircle = currentShape === 'circle';

  return (
    <div className={`flex flex-col items-center sm:items-start gap-2.5 ${className}`}>
      {/* 1:1 Aspect Ratio Photo Container */}
      <div className="relative group">
        <div
          className={`relative aspect-square w-36 h-36 sm:w-44 sm:h-44 overflow-hidden border border-slate-700/80 bg-gradient-to-b from-slate-800/80 to-slate-900/90 shadow-xl transition-all duration-300 ${
            isCircle ? 'rounded-full' : 'rounded-2xl'
          }`}
        >
          {!imageError ? (
            <img
              src={imageSrc}
              alt="Mohamad Hariz Rafie"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            /* Elegant Fallback Placeholder */
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center select-none bg-slate-900/90">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-800/90 border border-slate-700 text-sky-400 font-bold text-xl mb-2 shadow-inner">
                HR
              </div>
              <span className="text-xs font-semibold text-slate-200">
                Hariz Rafie
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">
                Photo Placeholder (1:1)
              </span>
            </div>
          )}

          {/* Subtle Hover Hint */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center p-3 text-center pointer-events-none">
            <Camera className="h-5 w-5 text-white/90 mb-1" />
            <span className="text-[10px] text-white/90 font-medium leading-tight">
              Add your photo as<br />
              <code className="text-sky-300 font-mono">public/profile.jpg</code>
            </span>
          </div>
        </div>

        {/* Shape Toggle Pill */}
        <button
          onClick={() => setCurrentShape(isCircle ? 'square' : 'circle')}
          className="absolute -bottom-2 right-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[10px] font-medium px-2 py-0.5 rounded-full border border-slate-600 shadow-sm transition-all"
          title="Toggle 1:1 shape (Square or Circle)"
          type="button"
        >
          {isCircle ? 'Circle 1:1' : 'Square 1:1'}
        </button>
      </div>
    </div>
  );
};
