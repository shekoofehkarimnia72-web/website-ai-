
import React from 'react';

const steps = [
  { step: '01', title: 'Discovery & Audit', content: 'Deep dive into your current metrics and customer pain points.' },
  { step: '02', title: 'Strategy & Wireframe', content: 'Mapping the high-converting path through psychological triggers.' },
  { step: '03', title: 'Fluid Design', content: 'Crafting the glossy, organic interface that captivates viewers.' },
  { step: '04', title: 'Optimization', content: 'Constant A/B testing to push conversion boundaries.' }
];

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-32 px-6 relative bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="reveal opacity-0 translate-y-10 transition-all duration-700 text-left">
            <h2 className="text-h2 mb-10 leading-none">The <span className="text-primary">Process</span></h2>
            <p className="text-body text-link mb-16 leading-relaxed opacity-80">
              We follow a rigorous conversion-first methodology to ensure your 
              investment yields measurable results from day one.
            </p>
            <button className="bg-white text-black px-12 py-5 rounded-full font-black text-lg hover:bg-primary transition-colors">
              How we work
            </button>
          </div>

          <div className="space-y-8">
            {steps.map((item, idx) => (
              <div 
                key={idx}
                className="flex gap-8 items-start p-8 glass rounded-3xl border border-white/5 hover:border-primary/20 transition-all reveal opacity-0 translate-y-10 duration-700 group"
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="text-4xl font-black text-white/5 group-hover:text-primary transition-colors duration-500">
                  {item.step}
                </div>
                <div>
                  <h4 className="text-2xl font-bold mb-4 text-white">{item.title}</h4>
                  <p className="text-link text-lg opacity-70">{item.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
