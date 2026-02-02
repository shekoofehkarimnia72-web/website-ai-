
import React from 'react';

const expertises = [
  {
    title: 'Conversion UX',
    description: 'We analyze user behavior patterns to build interfaces that feel intuitive and drive clicks.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    title: 'Dynamic Branding',
    description: 'Fluid identities that adapt across platforms while maintaining a high-end, glossy aesthetic.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    )
  },
  {
    title: 'Behavioral Audit',
    description: 'Data-driven insights that reveal exactly where you are losing customers in your funnel.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    )
  }
];

export const Expertise: React.FC = () => {
  return (
    <section id="expertise" className="py-32 px-6 bg-[#030303] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24 reveal opacity-0 translate-y-10 transition-all duration-700">
          <h2 className="text-h2 mb-8">Our Expertise</h2>
          <p className="text-body text-link max-w-4xl mx-auto opacity-80">
            We don't just build sites; we build revenue engines. 
            Every pixel is placed with a specific psychological intent to ensure maximum ROI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {expertises.map((item, idx) => (
            <div 
              key={idx}
              className={`glass p-12 rounded-[2.5rem] border border-white/5 hover:border-primary/30 transition-all group reveal opacity-0 translate-y-10 delay-[${idx * 100}ms] duration-700`}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-black transition-all">
                {item.icon}
              </div>
              <h3 className="text-3xl font-bold mb-6 text-white">{item.title}</h3>
              <p className="text-link text-lg leading-relaxed opacity-70">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
