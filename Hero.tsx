
import React from 'react';

const services = [
  {
    name: 'Google Ads Growth',
    value: 'Scale through intent-driven traffic.',
    features: ['Strategic Ad Management', 'High-Conversion Landing Pages', 'Performance Tracking & Reports']
  },
  {
    name: 'Social Funnel Growth',
    value: 'Convert scrolls into long-term sales.',
    features: ['Full Meta Ads Funnel', 'High-Converting Sales Pages', 'Automated Lead Nurturing']
  },
  {
    name: 'Digital Presence Optimization',
    value: 'Future-proof your brand ecosystem.',
    features: ['AI-Driven Automation', 'Advanced SEO & Speed Tuning', 'Conversion Audit & Improvements']
  }
];

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden hero-gradient">
      <div className="mesh-bg" />
      
      {/* Localized Nebula Depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full z-0 pointer-events-none opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1400px] h-[1400px] bg-gradient-to-r from-primary/10 via-cyan-500/10 to-transparent blur-[160px] animate-nebula-spin" />
      </div>
      
      <div className="max-w-7xl mx-auto text-center z-10 relative">
        <div className="inline-block py-2 px-6 rounded-full glass border border-white/10 text-primary text-[10px] font-black mb-12 tracking-[0.3em] uppercase animate-pulse">
          Premium Conversion Engine
        </div>
        
        <h1 className="text-h1 mb-12 text-white selection:bg-primary/20">
          We bring the 
          <br />
          <span className="bloom-highlight">
            <span className="bloom-glow"></span>
            <span className="green-shimmer-fast">shine</span>
          </span>
          {' '}to your{' '}
          <span className="bloom-highlight">
            <span className="bloom-glow" style={{ animationDelay: '-4s' }}></span>
            <span className="green-shimmer-fast">brand</span>
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-link max-w-4xl mx-auto mb-16 leading-relaxed opacity-90 font-medium">
          Our specialized design architecture uses cinematic depth and psychological 
          triggers to turn every viewer into a loyal, high-value buyer.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-28">
          <button className="w-full sm:w-auto bg-primary text-black px-12 py-6 rounded-full text-xl font-black shadow-[0_10px_40px_rgba(191,245,73,0.3)] hover:shadow-[0_15px_60px_rgba(191,245,73,0.5)] transition-all transform hover:-translate-y-1">
            Book a Strategy Call
          </button>
        </div>

        {/* Services / Pricing Block */}
        <div className="w-full max-w-7xl mx-auto reveal opacity-0 translate-y-16 transition-all duration-[1200ms] ease-out">
          <div className="text-center mb-16">
            <h2 className="text-h2 mb-4 text-white">Scaling Solutions</h2>
            <p className="text-body text-link/60 font-medium">Precision-engineered growth for modern businesses.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div 
                key={idx}
                className="glass p-10 rounded-[3rem] border border-white/10 flex flex-col items-start text-left hover:border-primary/40 transition-all group relative overflow-hidden h-full"
              >
                {/* Glow behind card */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 blur-[50px] group-hover:bg-primary/10 transition-all" />
                
                <h3 className="text-2xl font-black text-white mb-4 tracking-tight group-hover:text-primary transition-colors">
                  {service.name}
                </h3>
                <p className="text-link text-lg mb-10 leading-snug font-medium opacity-80">
                  {service.value}
                </p>
                
                <ul className="space-y-5 mb-12 w-full">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-4 text-white/70 text-base font-medium leading-tight">
                      <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="mt-auto w-full">
                  <div className="h-[1px] w-full bg-white/10 mb-8" />
                  <p className="text-[10px] text-primary font-black uppercase tracking-[0.2em] mb-2 opacity-60">Result Focused</p>
                  <p className="text-white font-bold">Get a custom plan</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
