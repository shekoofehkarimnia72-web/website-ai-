
import React from 'react';

const testimonials = [
  { name: 'Sarah Chen', role: 'CEO, Flux Labs', quote: 'Our conversion rate jumped from 1.2% to 4.8% in the first month. Incredible results.', image: 'https://picsum.photos/seed/sarah/100/100' },
  { name: 'Markus Weber', role: 'Founder, Synthetix', quote: 'Convert.io understands the psychology of sales better than any other agency.', image: 'https://picsum.photos/seed/markus/100/100' },
  { name: 'Elena Gomez', role: 'CMO, Horizon', quote: 'The new design didn’t just look better—it started paying for itself immediately.', image: 'https://picsum.photos/seed/elena/100/100' },
  { name: 'David Smith', role: 'Product Lead, Velocity', quote: 'Best investment we’ve made this year. High-level design meets data-driven strategy.', image: 'https://picsum.photos/seed/david/100/100' }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 overflow-hidden bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 mb-16 reveal opacity-0 translate-y-10 transition-all duration-700 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-6">Social Proof</h2>
        <p className="text-link text-lg">Trusted by the fastest growing modern companies.</p>
      </div>

      <div className="flex animate-infinite-scroll hover:[animation-play-state:paused] w-[200%] md:w-[150%] lg:w-[120%]">
        {[...testimonials, ...testimonials].map((item, idx) => (
          <div 
            key={idx}
            className="flex-shrink-0 w-[300px] md:w-[450px] mx-4"
          >
            <div className="glass p-8 md:p-10 rounded-3xl border border-white/5 h-full flex flex-col justify-between">
              <div className="text-xl md:text-2xl font-medium leading-relaxed mb-8 italic text-white/90">
                "{item.quote}"
              </div>
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-full grayscale hover:grayscale-0 transition-all cursor-pointer" />
                <div>
                  <div className="font-bold text-white">{item.name}</div>
                  <div className="text-sm text-link">{item.role}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
