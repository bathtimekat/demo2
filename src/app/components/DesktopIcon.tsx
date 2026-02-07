import React from 'react';
import { motion } from 'motion/react';
import { FolderHeart, FileHeart } from 'lucide-react';

interface DesktopIconProps {
  label: string;
  type?: 'folder' | 'file' | 'heart_exe';
  onClick?: () => void;
  x?: number;
  y?: number;
}

export function DesktopIcon({ label, type = 'folder', onClick, x = 0, y = 0, className }: DesktopIconProps & { className?: string }) {
  return (
    <motion.div
      drag
      dragMomentum={false}
      initial={{ x, y }}
      className={`absolute flex flex-col items-center gap-1 w-20 cursor-pointer group ${className}`}
      onClick={onClick}
    >
      <div className="relative">
        {type === 'folder' ? (
          <div className="relative">
            <FolderHeart 
              size={48} 
              className="text-[#E5989B] fill-[#FFB5B5] group-hover:scale-105 transition-transform" 
              strokeWidth={1.5}
            />
          </div>
        ) : type === 'file' ? (
          <div className="relative">
             <div className="bg-white border-2 border-[#E5989B] w-10 h-12 rounded-sm flex items-center justify-center shadow-sm group-hover:-translate-y-1 transition-transform">
               <FileHeart size={20} className="text-[#E5989B]" />
             </div>
          </div>
        ) : (
          /* Pixelated Heart EXE Icon */
          <div className="relative group-hover:scale-110 transition-transform duration-200">
            <svg width="48" height="48" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                fillRule="evenodd" 
                clipRule="evenodd" 
                d="M2 5H3V4H4V3H6V4H8V3H10V4H11V5H12V8H11V9H10V10H9V11H8V12H6V11H5V10H4V9H3V8H2V5ZM4 5V6H3V8H4V9H5V10H6V11H8V10H9V9H10V8H11V6H10V5H8V6H6V5H4Z" 
                fill="#FF6B6B"
              />
              <rect x="4" y="5" width="2" height="1" fill="#FFB5B5" />
              <rect x="8" y="5" width="2" height="1" fill="#FFB5B5" />
            </svg>
            <div className="absolute -bottom-1 -right-1 bg-white border border-[#8B4513] text-[8px] px-0.5 rounded shadow-sm font-bold text-[#8B4513]">
              EXE
            </div>
          </div>
        )}
      </div>
      <span className="text-xs font-bold text-[#8B4513] text-center bg-white/50 px-1 rounded backdrop-blur-sm">
        {label}
      </span>
    </motion.div>
  );
}
