
import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Expertise } from './components/Expertise';
import { Process } from './components/Process';
import { AuditSection } from './components/AuditSection';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { StickyCTA } from './components/StickyCTA';
import { BackgroundStars } from './components/BackgroundStars';

const App: React.FC = () => {
  useEffect(() => {
    const observerOptions = {
      root: null,
      threshold: 0.1,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const targets = document.querySelectorAll('.reveal');
    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-screen flex-col font-sans selection:bg-primary selection:text-black bg-black">
      <BackgroundStars />
      <StickyCTA />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Expertise />
        <Process />
        <AuditSection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;
