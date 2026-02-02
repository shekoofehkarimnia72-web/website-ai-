
import React from 'react';

export const AuditSection: React.FC = () => {
  return (
    <section id="audit" className="py-32 px-6 relative overflow-hidden bg-black">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[180px] -z-10" />
      
      <div className="max-w-5xl mx-auto bg-primary rounded-[4rem] p-16 md:p-24 text-black text-center relative overflow-hidden reveal opacity-0 translate-y-10 transition-all duration-1000 shadow-[0_0_80px_rgba(191,245,73,0.1)]">
        {/* Animated Background Element */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 Q 50 0 100 100" fill="none" stroke="black" strokeWidth="0.8" />
            <path d="M0 80 Q 50 -20 100 80" fill="none" stroke="black" strokeWidth="0.8" />
          </svg>
        </div>

        <div className="relative z-10">
          <h2 className="text-h2 mb-10 tracking-tighter">
            Is your website <br /> leaking revenue?
          </h2>
          <p className="text-body font-medium max-w-3xl mx-auto mb-16 opacity-80 leading-relaxed">
            Get a free 15-minute conversion audit. We'll show you exactly 3 
            things you can change today to boost your sales.
          </p>
          <div className="flex flex-col lg:flex-row gap-6 justify-center max-w-4xl mx-auto">
            <input 
              type="email" 
              placeholder="Your website URL" 
              className="bg-black/5 border border-black/10 rounded-full px-10 py-5 text-black placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-black/10 w-full text-lg"
            />
            <button className="bg-black text-white px-12 py-5 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-2xl whitespace-nowrap">
              Secure My Audit
            </button>
          </div>
          <p className="mt-10 text-sm font-bold opacity-40 uppercase tracking-widest">
            Limited Availability • No Obligation
          </p>
        </div>
      </div>
    </section>
  );
};
