/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useEffect } from 'react';
import { Language } from '../types';

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  lang: Language;
  onToggleLang: () => void;
  t: any;
}

const BrandLogo = () => (
  <div className="flex items-center gap-2">
    {/* Stylized Red Coffee Bean with Green Leaf */}
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.4 19.6C24.8 16.4 24.8 11.6 22.4 8.4C20 5.2 16 4.4 12.8 6C9.6 7.6 8 11.6 9.6 14.8C11.2 18 15.2 18.8 18.4 17.2" stroke="#D9381E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M11.6 13.2C9.2 16.4 9.2 21.2 11.6 24.4C14 27.6 18 28.4 21.2 26.8C24.4 25.2 26 21.2 24.4 18" stroke="#D9381E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9.6 14.8C8.4 13.6 7.2 12.8 6 12.8" stroke="#D9381E" strokeWidth="2" strokeLinecap="round"/>
      {/* Green Leaf */}
      <path d="M20 8C20 8 22 3 26 4C30 5 29 9 29 9C29 9 27 10 24 9.5" stroke="#4A7C59" strokeWidth="2" strokeLinecap="round" fill="#4A7C59" fillOpacity="0.2"/>
    </svg>
    <div className="flex flex-col leading-none">
        <span className="font-serif text-lg font-bold tracking-tight text-[#2C2A26]">红果咖啡</span>
        <span className="text-[8px] uppercase tracking-widest text-[#D9381E]">Red Cherry</span>
    </div>
  </div>
);

const Navbar: React.FC<NavbarProps> = ({ onNavClick, cartCount, onOpenCart, lang, onToggleLang, t }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMobileMenuOpen(false);
    onNavClick(e, targetId);
  };

  const handleCartClick = (e: React.MouseEvent) => {
      e.preventDefault();
      setMobileMenuOpen(false);
      onOpenCart();
  }

  // Text color matches brand now, background handles transparency
  const containerClass = scrolled || mobileMenuOpen 
    ? 'bg-[#FDFBF7]/95 backdrop-blur-md py-3 shadow-sm border-b border-[#D9381E]/10' 
    : 'bg-transparent py-6';

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${containerClass}`}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#" 
            onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                onNavClick(e, ''); 
            }}
            className="z-50 relative hover:scale-105 transition-transform duration-300"
          >
            <BrandLogo />
          </a>
          
          {/* Center Links - Desktop */}
          <div className="hidden md:flex items-center gap-12 text-sm font-medium tracking-widest uppercase text-[#2C2A26]">
            <a href="#products" onClick={(e) => handleLinkClick(e, 'products')} className="hover:text-[#D9381E] transition-colors relative group">
                {t.shop}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D9381E] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#science" onClick={(e) => handleLinkClick(e, 'science')} className="hover:text-[#D9381E] transition-colors relative group">
                {t.science}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D9381E] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-[#D9381E] transition-colors relative group">
                {t.about}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D9381E] transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')} className="hover:text-[#D9381E] transition-colors relative group">
                {t.journal}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D9381E] transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6 z-50 relative text-[#2C2A26]">
            {/* Language Toggle */}
            <button 
                onClick={onToggleLang}
                className="text-xs font-bold border border-[#2C2A26] px-2 py-1 hover:bg-[#2C2A26] hover:text-[#FDFBF7] transition-colors"
            >
                {lang === 'zh' ? 'EN' : '中'}
            </button>

            <button 
              onClick={handleCartClick}
              className="text-sm font-medium uppercase tracking-widest hover:text-[#D9381E] transition-colors hidden sm:block flex items-center gap-2"
            >
              <span>{t.cart}</span>
              <span className="bg-[#D9381E] text-white text-[10px] px-1.5 py-0.5 rounded-full">{cartCount}</span>
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="block md:hidden focus:outline-none text-[#2C2A26]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
               {mobileMenuOpen ? (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                 </svg>
               ) : (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                 </svg>
               )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#FDFBF7] z-40 flex flex-col justify-center items-center transition-all duration-500 ease-in-out ${
          mobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-10 pointer-events-none'
      }`}>
          <div className="flex flex-col items-center space-y-8 text-xl font-serif font-medium text-[#2C2A26]">
            <a href="#products" onClick={(e) => handleLinkClick(e, 'products')} className="hover:text-[#D9381E] transition-colors">{t.shop}</a>
            <a href="#science" onClick={(e) => handleLinkClick(e, 'science')} className="hover:text-[#D9381E] transition-colors">{t.science}</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-[#D9381E] transition-colors">{t.about}</a>
            <a href="#journal" onClick={(e) => handleLinkClick(e, 'journal')} className="hover:text-[#D9381E] transition-colors">{t.journal}</a>
            <button 
                onClick={handleCartClick} 
                className="hover:text-[#D9381E] transition-colors text-base uppercase tracking-widest font-sans mt-8"
            >
                {t.cart} ({cartCount})
            </button>
          </div>
      </div>
    </>
  );
};

export default Navbar;