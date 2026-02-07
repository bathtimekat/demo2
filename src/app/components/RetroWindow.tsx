import React from 'react';
import { X, Minus, Square } from 'lucide-react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface RetroWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  initial?: any;
  animate?: any;
  drag?: boolean;
  onClose?: () => void;
  isFocused?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function RetroWindow({
  title,
  children,
  className,
  initial,
  animate,
  drag = true,
  onClose,
  isFocused = true,
  onClick,
  style,
}: RetroWindowProps) {
  return (
    <motion.div
      initial={initial}
      animate={animate}
      drag={drag}
      dragMomentum={false}
      onClick={onClick}
      className={twMerge(
        "flex flex-col border-2 rounded-lg overflow-hidden shadow-lg bg-[#FFF5F5]",
        isFocused ? "z-50" : "z-10",
        className
      )}
      style={{
        borderColor: '#E5989B',
        boxShadow: '4px 4px 0px rgba(229, 152, 155, 0.4)',
        ...style
      }}
    >
      {/* Title Bar */}
      <div 
        className="flex items-center justify-between px-2 py-1 select-none"
        style={{ backgroundColor: '#E5989B' }}
      >
        <div className="flex items-center gap-2">
           {/* Decorative dots if needed, or just title */}
           <div className="flex gap-1">
             <div className="w-2 h-2 rounded-full bg-[#D67C80]"></div>
             <div className="w-2 h-2 rounded-full bg-[#D67C80]"></div>
           </div>
           <span className="text-xs font-bold text-white tracking-wide uppercase ml-1 font-mono">
             {title}
           </span>
        </div>
        <div className="flex items-center gap-1">
          {onClose && (
            <button 
              onClick={(e) => { e.stopPropagation(); onClose(); }}
              className="p-0.5 hover:bg-[#D67C80] rounded transition-colors text-white"
            >
              <X size={12} strokeWidth={3} />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 relative font-sans text-[#8B4513]">
        {children}
      </div>
    </motion.div>
  );
}
