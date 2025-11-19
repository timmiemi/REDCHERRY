
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import { Language } from '../types';
import { CONTACT_INFO } from '../constants';

interface FooterProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
  lang: Language;
  t: any;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick, lang, t }) => {
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [email, setEmail] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  const handleSubscribe = () => {
    if (!email) return;
    setSubscribeStatus('loading');
    setTimeout(() => {
      setSubscribeStatus('success');
      setEmail('');
    }, 1500);
  };

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <footer className="bg-[#EBE7DE] pt-24 pb-12 px-6 text-[#5D5A53]">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        
        <div className="md:col-span-4">
          <h4 className="text-2xl font-serif text-[#2C2A26] mb-6">{lang === 'zh' ? '红果咖啡' : 'Red Cherry'}</h4>
          <p className="max-w-xs font-light leading-relaxed mb-6">
            {lang === 'zh' 
                ? '尊重每一颗豆子。从种子到杯中的艺术。' 
                : 'Designing coffee experiences that feel natural. Born from the earth, brewed for the soul.'}
          </p>
          <div className="space-y-3 text-sm">
            <p className="flex gap-2 items-center group cursor-pointer" onClick={() => handleCopy(CONTACT_INFO.phone, 'phone')}>
                <span className="font-medium text-[#2C2A26] w-12">Phone:</span> 
                <span className="hover:text-[#D9381E] transition-colors">{CONTACT_INFO.phone}</span>
                {copied === 'phone' && <span className="text-[10px] text-[#D9381E] uppercase tracking-widest font-bold ml-2">Copied</span>}
            </p>
            <p className="flex gap-2 items-center group cursor-pointer" onClick={() => handleCopy(CONTACT_INFO.email, 'email')}>
                <span className="font-medium text-[#2C2A26] w-12">Email:</span> 
                <span className="hover:text-[#D9381E] transition-colors">{CONTACT_INFO.email}</span>
                {copied === 'email' && <span className="text-[10px] text-[#D9381E] uppercase tracking-widest font-bold ml-2">Copied</span>}
            </p>
          </div>
        </div>

        <div className="md:col-span-2">
          <h4 className="font-medium text-[#2C2A26] mb-6 tracking-wide text-sm uppercase">{t.shop}</h4>
          <ul className="space-y-4 font-light">
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#D9381E] transition-colors underline-offset-4 hover:underline">All Products</a></li>
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#D9381E] transition-colors underline-offset-4 hover:underline">Beans</a></li>
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#D9381E] transition-colors underline-offset-4 hover:underline">Equipment</a></li>
          </ul>
        </div>
        
        <div className="md:col-span-2">
          <h4 className="font-medium text-[#2C2A26] mb-6 tracking-wide text-sm uppercase">{t.about}</h4>
          <ul className="space-y-4 font-light">
            <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-[#D9381E] transition-colors underline-offset-4 hover:underline">Our Story</a></li>
            <li><a href="#journal" onClick={(e) => onLinkClick(e, 'journal')} className="hover:text-[#D9381E] transition-colors underline-offset-4 hover:underline">Journal</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="font-medium text-[#2C2A26] mb-6 tracking-wide text-sm uppercase">Newsletter</h4>
          <div className="flex flex-col gap-4">
            <input 
              type="email" 
              placeholder="email@address.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={subscribeStatus === 'loading' || subscribeStatus === 'success'}
              className="bg-transparent border-b border-[#A8A29E] py-2 text-lg outline-none focus:border-[#D9381E] transition-colors placeholder-[#A8A29E]/70 text-[#2C2A26] disabled:opacity-50" 
            />
            <button 
              onClick={handleSubscribe}
              disabled={subscribeStatus !== 'idle' || !email}
              className="self-start text-sm font-medium uppercase tracking-widest mt-2 hover:text-[#D9381E] disabled:cursor-default disabled:hover:text-[#5D5A53] disabled:opacity-50 transition-opacity"
            >
              {subscribeStatus === 'idle' && (lang === 'zh' ? '订阅' : 'Subscribe')}
              {subscribeStatus === 'loading' && '...'}
              {subscribeStatus === 'success' && '✓'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto mt-20 pt-8 border-t border-[#D9381E]/20 flex flex-col md:flex-row justify-between items-center text-xs uppercase tracking-widest opacity-60">
        <p>© 2025 Red Cherry Coffee.</p>
      </div>
    </footer>
  );
};

export default Footer;
