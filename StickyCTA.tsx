
import React from 'react';

export const StickyCTA: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-4 md:right-6 z-[100] pointer-events-none flex justify-end items-end max-w-[90vw]">
      <div className="pointer-events-auto bg-white rounded-2xl md:rounded-full py-2 px-3 md:py-2.5 md:px-6 flex items-center gap-3 md:gap-8 shadow-[0_15px_40px_rgba(0,0,0,0.4)] animate-float border border-white/20">
        <div className="flex flex-col">
          <span className="text-black font-black text-xs md:text-sm leading-tight">Ready to convert?</span>
          <span className="text-[7px] md:text-[8px] font-bold text-gray-400 tracking-wider uppercase">Limited spots available</span>
        </div>
        
        <button className="bg-primary text-black px-3 py-1.5 md:px-5 md:py-2 rounded-xl md:rounded-full font-black text-[10px] md:text-xs whitespace-nowrap btn-shine hover:scale-105 transition-transform shadow-[0_5px_15px_rgba(191,245,73,0.2)]">
          Secure Your Slot
        </button>
      </div>
    </div>
  );
};
