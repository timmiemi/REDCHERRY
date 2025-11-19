
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { Language } from '../types';

interface HeroProps {
    lang: Language;
    t: any;
}

const Hero: React.FC<HeroProps> = ({ lang, t }) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      
      try {
        window.history.pushState(null, '', `#${targetId}`);
      } catch (err) {
        // Ignore SecurityError
      }
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[800px] overflow-hidden bg-[#2C2A26]">
      
      {/* Background Image - Ripe Coffee Cherries to match "Red Cherry" theme */}
      <div className="absolute inset-0 w-full h-full">
        <img 
            src="https://images.pexels.com/photos/4109748/pexels-photo-4109748.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1" 
            alt="Red Coffee Cherries" 
            className="w-full h-full object-cover opacity-60"
        />
        {/* Gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2C2A26]/30 via-transparent to-[#2C2A26]/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
        <div className="animate-fade-in-up">
          <span className="block text-xs md:text-sm font-medium uppercase tracking-[0.3em] text-[#FDFBF7] mb-6 border-y border-[#D9381E] py-3 mx-auto w-fit bg-black/20 backdrop-blur-sm">
            {t.badge}
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-normal text-[#FDFBF7] tracking-tight mb-8 drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="max-w-lg mx-auto text-lg md:text-xl text-[#FDFBF7]/90 font-light leading-relaxed mb-12">
            {t.subtitle}
          </p>
          
          <a 
            href="#products" 
            onClick={(e) => handleNavClick(e, 'products')}
            className="group relative px-12 py-4 bg-[#D9381E] text-white text-sm font-semibold uppercase tracking-widest hover:bg-[#B02E18] transition-all duration-300 overflow-hidden shadow-lg hover:shadow-red-900/50 inline-block"
          >
            <span className="relative z-10">{t.cta}</span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-white/50 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-widest">{t.scroll}</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
