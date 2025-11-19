
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import { Product } from '../types';
import { CONTACT_INFO } from '../constants';

interface CheckoutProps {
  items: Product[];
  onBack: () => void;
  t: any;
}

const Checkout: React.FC<CheckoutProps> = ({ items, onBack, t }) => {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-24 px-6 bg-[#FDFBF7] animate-fade-in-up">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#A8A29E] hover:text-[#D9381E] transition-colors mb-12"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          {t.back}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Contact / WeChat QR */}
          <div>
            <h1 className="text-3xl font-serif text-[#2C2A26] mb-8">{t.title}</h1>
            
            <div className="bg-white p-8 md:p-10 border border-[#EBE7DE] shadow-lg shadow-[#2C2A26]/5">
                <div className="flex flex-col items-center text-center mb-8">
                    <h2 className="text-xl font-serif text-[#2C2A26] mb-4">{t.scan_title}</h2>
                    <p className="text-[#5D5A53] font-light mb-8 max-w-sm">{t.scan_desc}</p>
                    
                    <div className="relative group cursor-pointer" onClick={() => handleCopy('RedCherryCoffee', 'wechat')}>
                        <div className="w-56 h-56 bg-[#FDFBF7] p-3 border border-[#D9381E]/20 shadow-inner mb-4 mx-auto">
                            <img 
                                src={CONTACT_INFO.wechatQR} 
                                alt="WeChat QR Code" 
                                className="w-full h-full object-contain mix-blend-multiply" 
                            />
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 backdrop-blur-sm">
                            <span className="text-[#D9381E] font-medium text-sm uppercase tracking-widest">
                                {copiedField === 'wechat' ? 'Copied!' : 'Scan or Search ID'}
                            </span>
                        </div>
                    </div>
                    
                    <button 
                        onClick={() => handleCopy('RedCherryCoffee', 'wechat')}
                        className="text-sm font-medium uppercase tracking-widest text-[#A8A29E] mt-2 hover:text-[#D9381E] transition-colors flex items-center gap-2"
                    >
                        WeChat ID: RedCherryCoffee
                        {copiedField === 'wechat' && <span className="text-[#D9381E] text-xs">✓</span>}
                    </button>
                </div>

                <div className="space-y-6 border-t border-[#EBE7DE] pt-8">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#2C2A26] mb-2 text-center">{t.steps ? t.steps[0].split(' ')[0] + ' Steps' : 'How to Order'}</h3>
                    <ul className="space-y-4">
                        {t.steps && t.steps.map((step: string, idx: number) => (
                             <li key={idx} className="flex gap-4 items-start text-sm text-[#5D5A53] bg-[#FDFBF7] p-3 rounded border border-[#EBE7DE]/50">
                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#2C2A26] text-white flex items-center justify-center text-xs font-bold mt-0.5">{idx + 1}</span>
                                <span className="leading-tight">{step}</span>
                             </li>
                        ))}
                    </ul>
                </div>
                
                <div className="mt-10 pt-8 border-t border-[#EBE7DE]">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#2C2A26] mb-6">{t.contact_details}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Phone Card */}
                        <div 
                            onClick={() => handleCopy(CONTACT_INFO.phone, 'phone')}
                            className="group flex items-start gap-3 p-4 border border-[#EBE7DE] hover:border-[#D9381E] hover:bg-[#FFF5F5] transition-all cursor-pointer"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#D9381E" className="w-5 h-5 mt-0.5 flex-shrink-0">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                            </svg>
                            <div>
                                <div className="flex justify-between items-center w-full">
                                    <p className="text-xs uppercase tracking-widest text-[#A8A29E] mb-1">Mobile</p>
                                    {copiedField === 'phone' && <span className="text-[10px] text-[#D9381E] font-bold uppercase">Copied</span>}
                                </div>
                                <p className="text-[#2C2A26] font-medium text-sm">{CONTACT_INFO.phone}</p>
                            </div>
                        </div>

                        {/* Email Card */}
                        <div 
                            onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                            className="group flex items-start gap-3 p-4 border border-[#EBE7DE] hover:border-[#D9381E] hover:bg-[#FFF5F5] transition-all cursor-pointer"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#D9381E" className="w-5 h-5 mt-0.5 flex-shrink-0">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                            </svg>
                            <div className="overflow-hidden w-full">
                                <div className="flex justify-between items-center w-full">
                                    <p className="text-xs uppercase tracking-widest text-[#A8A29E] mb-1">Email</p>
                                    {copiedField === 'email' && <span className="text-[10px] text-[#D9381E] font-bold uppercase">Copied</span>}
                                </div>
                                <p className="text-[#2C2A26] font-medium text-sm break-all">{CONTACT_INFO.email}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          {/* Right Column: Summary */}
          <div className="lg:pl-12 lg:border-l border-[#EBE7DE]">
            <h2 className="text-xl font-serif text-[#2C2A26] mb-8">{t.summary}</h2>
            
            <div className="space-y-6 mb-8">
               {items.map((item, idx) => (
                 <div key={idx} className="flex gap-4 animate-fade-in-up" style={{animationDelay: `${idx * 100}ms`}}>
                    <div className="w-16 h-16 bg-[#EBE7DE] relative border border-[#EBE7DE]">
                       <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                       <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#D9381E] text-white text-[10px] flex items-center justify-center rounded-full shadow-sm">1</span>
                    </div>
                    <div className="flex-1">
                       <h3 className="font-serif text-[#2C2A26] text-base">{item.name}</h3>
                       <p className="text-xs text-[#A8A29E]">{item.category}</p>
                    </div>
                    <span className="text-sm text-[#5D5A53]">${item.price}</span>
                 </div>
               ))}
            </div>

            <div className="border-t border-[#EBE7DE] pt-6 space-y-2">
              <div className="flex justify-between text-sm text-[#5D5A53]">
                 <span>{t.subtotal || 'Subtotal'}</span>
                 <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-sm text-[#5D5A53]">
                 <span>Shipping</span>
                 <span className="text-[#A8A29E] text-xs uppercase tracking-widest">Calculated later</span>
              </div>
            </div>
            
            <div className="border-t border-[#EBE7DE] mt-6 pt-6">
               <div className="flex justify-between items-center">
                 <span className="font-serif text-xl text-[#2C2A26]">{t.total}</span>
                 <div className="flex items-end gap-2">
                   <span className="text-xs text-[#A8A29E] mb-1">Est.</span>
                   <span className="font-serif text-2xl text-[#2C2A26]">${total}</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
