
import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-4 px-6 lg:px-12 bg-black/40 backdrop-blur-2xl border-b border-white/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left: Logo Only */}
        <div className="flex items-center">
          <div className="text-2xl font-black tracking-tighter text-white">
            CONVERT<span className="text-primary">.</span>
          </div>
        </div>

        {/* Center: Navigation */}
        <div className="hidden lg:flex items-center gap-10 text-xs font-bold uppercase tracking-widest text-link">
          <a href="#expertise" className="hover:text-primary transition-colors">Expertise</a>
          <a href="#process" className="hover:text-primary transition-colors">Process</a>
          <a href="#audit" className="hover:text-primary transition-colors">Audit</a>
          <a href="#testimonials" className="hover:text-primary transition-colors">Results</a>
        </div>

        {/* Right: CTA Only */}
        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-2 bg-primary text-black px-7 py-3 rounded-full font-black text-xs uppercase tracking-wider hover:scale-105 transition-transform shadow-[0_0_30px_rgba(191,245,73,0.25)]">
            Book a Strategy Call
          </button>
          <button className="md:hidden bg-primary text-black px-5 py-2.5 rounded-full font-black text-[10px] uppercase">
            Book Call
          </button>
        </div>
      </div>
    </nav>
  );
};
