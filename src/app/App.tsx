import React, { useState } from 'react';
import { RetroWindow } from './components/RetroWindow';
import { DesktopIcon } from './components/DesktopIcon';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, AlertTriangle, X, Calendar as CalendarIcon, ChevronLeft, ChevronRight, Music } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, addDays, subDays, isSameMonth, isSameDay, setMonth, setYear } from 'date-fns';
import couponImage from 'figma:asset/84accbb5bc98534bd06e12003dde677ce8724722.png';
import roseImage from 'figma:asset/28b7f6b898f458d0ebdbabc01c15a2811a6b9d4a.png';

// Personal memory images
import memory1 from 'figma:asset/bba836c71f2a6a2bc9165171205e8055c933d0f5.png';
import memory2 from 'figma:asset/27965f33bc87341cd0f0cf513145c19784e45a1b.png';
import memory3 from 'figma:asset/ce82099570f1c1114ba1e1a79424e0364639b341.png';
import memory4 from 'figma:asset/b92922ce193b007bcd39baea68aeb4ea26356081.png';
import memory5 from 'figma:asset/785bb0e2286ddf25f5b695f9a68e152cdf7a5f29.png';
import memory6 from 'figma:asset/9843b1c3a23459c8a54a446a4cdc82ffb6e70de6.png';
import dogImage from 'figma:asset/35cae8516907f4b63d62d99a4cba67be4a6c923d.png';

// Images for the gallery
const memoryImages = [
  memory1,
  memory2,
  memory3,
  memory4,
  memory5,
  memory6
];

// 3D Retro Button Component
const Button3D = ({ onClick, children, variant = 'primary', className, onMouseEnter, style }: any) => {
  const colors = variant === 'primary' 
    ? { bg: 'bg-[#FFB5B5]', border: 'border-[#E5989B]', text: 'text-[#8B4513]' }
    : { bg: 'bg-white', border: 'border-[#E5989B]', text: 'text-[#E5989B]' };

  return (
    <motion.button
      whileTap={{ y: 2, boxShadow: '0px 0px 0px 0px rgba(0,0,0,0)' }}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      style={{
        boxShadow: '0px 4px 0px 0px #D67C80',
        ...style
      }}
      className={`
        px-6 py-2 rounded-lg font-bold text-sm uppercase tracking-wide
        border-2 ${colors.border} ${colors.bg} ${colors.text}
        transition-colors relative active:top-[2px]
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
};

function CalendarView() {
  // Fixed to February 2025
  const currentDate = new Date(2025, 1, 1); 

  const firstDayOfMonth = startOfMonth(currentDate);
  const lastDayOfMonth = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: firstDayOfMonth, end: lastDayOfMonth });
  
  const startDay = getDay(firstDayOfMonth);
  
  const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <div className="p-2 font-mono">
      <div className="bg-white border-2 border-l-[#8B4513]/20 border-t-[#8B4513]/20 border-r-white border-b-white p-2 mb-2 shadow-inner">
        <h2 className="text-[#8B4513] font-bold uppercase tracking-wide text-center text-sm">
          {format(currentDate, 'MMMM yyyy')}
        </h2>
      </div>

      <div className="grid grid-cols-7 gap-px bg-[#E5989B] border border-[#E5989B] p-px">
        {weekDays.map(day => (
          <div key={day} className="bg-[#FFF0F0] text-[10px] font-bold text-[#8B4513] text-center py-1">
            {day}
          </div>
        ))}
        
        {Array.from({ length: startDay }).map((_, i) => (
          <div key={`empty-${i}`} className="bg-[#FFF0F0]" />
        ))}
        
        {daysInMonth.map(day => {
          const isFeb14 = day.getDate() === 14;
          const isToday = isSameDay(day, new Date());
          
          return (
            <div 
              key={day.toString()} 
              className={`
                aspect-square flex items-center justify-center text-xs relative
                ${isFeb14 ? 'bg-[#FFF0F0] text-[#FF6B6B] font-bold ring-1 ring-inset ring-[#FF6B6B]' : 'bg-white text-[#8B4513]'}
              `}
            >
              <span className={`z-10 relative ${isFeb14 ? 'text-[#FF6B6B]' : ''}`}>{day.getDate()}</span>
              {isFeb14 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  >
                    <Heart size={24} className="text-[#FF6B6B]/40 fill-[#FF6B6B]/40" />
                  </motion.div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
  const [isYesClicked, setIsYesClicked] = useState(false);
  const [windows, setWindows] = useState({
    main: true,
    us: true,
    warning: false,
    calendar: true,
    rose: true,
    note: true,
  });
  const [zIndexOrder, setZIndexOrder] = useState<string[]>(['main', 'us', 'calendar', 'rose', 'note']);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const bringToFront = (windowName: string) => {
    setZIndexOrder(prev => {
      const newOrder = prev.filter(w => w !== windowName);
      return [...newOrder, windowName];
    });
  };

  const getZIndex = (windowName: string) => {
    return 10 + zIndexOrder.indexOf(windowName);
  };

  const moveNoButton = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    setNoBtnPosition({ x, y });
  };

  const handleYesClick = () => {
    setIsYesClicked(true);
    setWindows(prev => ({ ...prev, warning: false, main: false }));
  };

  const toggleWindow = (key: keyof typeof windows) => {
    setWindows(prev => {
      const isOpen = !prev[key];
      if (isOpen) {
        bringToFront(key);
      }
      return { ...prev, [key]: isOpen };
    });
  };

  return (
    <div className="min-h-screen w-full bg-[#FFF0F0] overflow-hidden font-sans relative selection:bg-[#E5989B] selection:text-white pb-10">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#E5989B 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      {/* Desktop Icons */}
      <DesktopIcon 
        label="Us" 
        x={50} 
        y={50} 
        onClick={() => toggleWindow('us')} 
      />
      
      <DesktopIcon 
        label="Calendar" 
        x={50} 
        y={150} 
        onClick={() => toggleWindow('calendar')} 
        type="file"
      />

      <DesktopIcon 
        label="Rose.png" 
        x={50} 
        y={350} 
        onClick={() => toggleWindow('rose')} 
        type="file"
      />

      <DesktopIcon 
        label="Note.txt" 
        x={150} 
        y={50} 
        type="file" 
        onClick={() => toggleWindow('note')} 
      />

      <DesktopIcon 
        label="Important.exe" 
        x={150} 
        y={150} 
        type="heart_exe" 
        onClick={() => {
          setWindows(prev => ({ ...prev, main: true }));
          bringToFront('main');
        }}
      />

      {/* Main Question Window */}
      <AnimatePresence>
        {windows.main && !isYesClicked && (
          <>
            {/* Backdrop for emphasis */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/20 z-[90] pointer-events-none"
            />
            
            <RetroWindow 
              title="IMPORTANT" 
              initial={{ x: '50%', y: '50%', translateX: '-50%', translateY: '-50%', scale: 0.5, opacity: 0 }}
              animate={{ 
                x: '50%', 
                y: '50%', 
                translateX: '-50%', 
                translateY: '-50%', 
                scale: 1, 
                opacity: 1,
                boxShadow: "0px 10px 40px rgba(0,0,0,0.2), 4px 4px 0px rgba(229, 152, 155, 1)"
              }}
              exit={{ scale: 0.8, opacity: 0 }}
              className={`absolute top-1/2 left-1/2 w-[90vw] md:w-[420px] border-2`}
              style={{ 
                zIndex: 9999,
                borderColor: '#FF6B6B',
                // Overridden by animate prop but good fallback
                boxShadow: '0px 10px 40px rgba(0,0,0,0.2), 4px 4px 0px rgba(229, 152, 155, 1)'
              }}
              onClose={() => toggleWindow('main')}
              onClick={() => bringToFront('main')}
            >
              <div className="flex flex-col items-center text-center gap-6 py-6 bg-white/50">
              <div className="relative w-full flex justify-center">
                 <img 
                   src={couponImage} 
                   alt="Love Coupon" 
                   className="w-[200px] md:w-[280px] object-contain rotate-[-2deg] hover:rotate-0 transition-transform duration-300 drop-shadow-md" 
                 />
              </div>

              <p className="font-bold text-xl md:text-2xl text-[#8B4513]">
                Will you be my Valentine?
              </p>
              
              <div className="flex w-full justify-center items-center">
                <Button3D onClick={handleYesClick} className="z-20 w-[120px] py-3 text-lg md:text-xl">
                  YES
                </Button3D>
              </div>
            </div>
          </RetroWindow>
          </>
        )}
      </AnimatePresence>

      {/* Success Window */}
      <AnimatePresence>
        {isYesClicked && (
          <RetroWindow 
            title="YAYAYYAYAYAYYAY" 
            initial={{ scale: 0.8, opacity: 0, x: '50%', y: '50%', translateX: '-50%', translateY: '-50%' }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute top-1/2 left-1/2 w-[90vw] md:w-[450px] z-[100] bg-white"
            onClose={() => setIsYesClicked(false)}
          >
            <div className="flex flex-col items-center gap-6 py-4">
               <div className="flex gap-2">
                 {[1,2,3,4,5].map(i => (
                   <motion.div
                     key={i}
                     animate={{ y: [0, -10, 0] }}
                     transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                   >
                     <Heart className="fill-[#E5989B] text-[#E5989B]" size={24} />
                   </motion.div>
                 ))}
               </div>
               
               <h1 className="text-2xl md:text-3xl font-bold text-[#E5989B] text-center">YAY! ❤️</h1>
               <p className="text-center text-[#8B4513] text-sm md:text-base">
                 Date confirmed! 
               </p>
            </div>
          </RetroWindow>
        )}
      </AnimatePresence>

      {/* "Us" Window (formerly Love Story) */}
      <AnimatePresence>
        {windows.us && (
          <RetroWindow 
            title="C:/Users/You/Love/Us" 
            initial={{ x: '50%', y: 150, translateX: '-50%' }}
            className="absolute top-[100px] left-1/2 w-[90vw] md:w-[500px]"
            style={{ zIndex: getZIndex('us') }}
            onClose={() => toggleWindow('us')}
            onClick={() => bringToFront('us')}
          >
             <div className="grid grid-cols-2 md:grid-cols-3 gap-2 p-1 max-h-[400px] overflow-y-auto custom-scrollbar">
               {memoryImages.map((src, index) => (
                 <motion.div 
                    key={index} 
                    className="aspect-square bg-white p-1 border border-[#E5989B]/30 shadow-sm cursor-pointer hover:scale-105 transition-transform"
                    whileHover={{ zIndex: 10 }}
                    onClick={() => setActiveImage(src)}
                 >
                    <img src={src} alt={`Memory ${index + 1}`} className="w-full h-full object-cover rounded-sm" />
                 </motion.div>
               ))}
             </div>
             <div className="mt-2 text-[10px] text-[#8B4513]/70 px-1 font-mono">
               {memoryImages.length} items • 1.4 MB
             </div>
          </RetroWindow>
        )}
      </AnimatePresence>

      {/* Calendar Window */}
      <AnimatePresence>
        {windows.calendar && (
          <RetroWindow 
            title="Calendar.exe" 
            initial={{ x: '50%', y: 200, translateX: '-50%' }}
            className="absolute top-[150px] left-1/2 w-[85vw] md:w-[300px]"
            style={{ zIndex: getZIndex('calendar') }}
            onClose={() => toggleWindow('calendar')}
            onClick={() => bringToFront('calendar')}
          >
            <CalendarView />
          </RetroWindow>
        )}
      </AnimatePresence>

      {/* Rose Image Window */}
      <AnimatePresence>
        {windows.rose && (
          <RetroWindow
            title="Rose.png"
            initial={{ x: '50%', y: 350, translateX: '-50%' }}
            className="absolute top-[350px] left-1/2 w-[250px]"
            style={{ zIndex: getZIndex('rose') }}
            onClose={() => toggleWindow('rose')}
            onClick={() => bringToFront('rose')}
          >
            <div className="flex items-center justify-center p-2 bg-white/50">
              <img 
                src={roseImage} 
                alt="Pixel Rose" 
                className="w-full object-contain drop-shadow-sm" 
              />
            </div>
          </RetroWindow>
        )}
      </AnimatePresence>

      {/* Note.txt Window */}
      <AnimatePresence>
        {windows.note && (
          <RetroWindow
            title="Note.txt - Notepad"
            initial={{ x: '50%', y: 100, translateX: '-50%' }}
            className="absolute top-[50px] left-1/2 w-[90vw] md:w-[350px]"
            style={{ zIndex: getZIndex('note') }}
            onClose={() => toggleWindow('note')}
            onClick={() => bringToFront('note')}
          >
            <div className="flex flex-col h-full bg-white min-h-[200px]">
              {/* Fake Menu Bar */}
              <div className="flex gap-2 px-1 py-0.5 border-b border-[#E5989B]/30 text-[11px] text-[#8B4513]">
                <span className="cursor-pointer hover:bg-[#E5989B]/10 px-1 rounded-sm">File</span>
                <span className="cursor-pointer hover:bg-[#E5989B]/10 px-1 rounded-sm">Edit</span>
                <span className="cursor-pointer hover:bg-[#E5989B]/10 px-1 rounded-sm">Format</span>
                <span className="cursor-pointer hover:bg-[#E5989B]/10 px-1 rounded-sm">View</span>
                <span className="cursor-pointer hover:bg-[#E5989B]/10 px-1 rounded-sm">Help</span>
              </div>
              {/* Content */}
              <textarea 
                readOnly
                className="flex-1 p-2 font-mono text-sm text-[#8B4513] resize-none focus:outline-none custom-scrollbar bg-white selection:bg-[#E5989B] selection:text-white"
                defaultValue={`I want in fact more of you.
In my mind
I am dressing you with light...
<3 <3 <3`}
              />
            </div>
          </RetroWindow>
        )}
      </AnimatePresence>

      {/* Full Size Image Viewer Overlay */}
      <AnimatePresence>
        {activeImage && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-10"
             onClick={() => setActiveImage(null)}
           >
             <motion.div 
               initial={{ scale: 0.9 }}
               animate={{ scale: 1 }}
               className="bg-white p-2 rounded-lg max-w-4xl max-h-full shadow-2xl relative"
               onClick={(e) => e.stopPropagation()}
             >
                <button 
                  onClick={() => setActiveImage(null)}
                  className="absolute -top-4 -right-4 bg-[#E5989B] text-white p-2 rounded-full shadow-lg hover:bg-[#D67C80] transition-colors"
                >
                  <X size={20} />
                </button>
                <img src={activeImage} alt="Full memory" className="max-w-full max-h-[80vh] rounded" />
             </motion.div>
           </motion.div>
        )}
      </AnimatePresence>

      {/* Remember to love yourself popup */}
      <RetroWindow
        title="Reminder"
        initial={{ x: '50%', y: 400, translateX: '-50%' }}
        className="absolute bottom-10 right-10 w-[90vw] md:w-[280px] z-10"
        onClick={() => bringToFront('reminder')}
      >
        <div className="flex flex-col items-center gap-2 py-2">
           <Heart size={40} className="fill-[#FF6B6B] text-[#FF6B6B]" />
           <h3 className="font-bold text-center mt-2 px-4">i hate how Hinge actually worked i love it.</h3>
           <div className="flex gap-2 w-full mt-2">
              <button className="flex-1 border border-[#E5989B] rounded text-xs py-1 hover:bg-[#E5989B] hover:text-white transition-colors">
                 Close
              </button>
           </div>
        </div>
      </RetroWindow>
      
      {/* Decorative Dog */}
      <img
        src={dogImage}
        alt="Pixel Dog"
        className="absolute bottom-4 right-4 w-[120px] md:w-[160px] pointer-events-none z-0 opacity-90"
      />

      {/* Add global styles for custom scrollbar */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #FFF5F5;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E5989B;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #D67C80;
        }
      `}</style>
    </div>
  );
}
