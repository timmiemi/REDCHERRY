/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  t: any;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onAddToCart, t }) => {
  return (
    <div className="pt-24 min-h-screen bg-[#FDFBF7] animate-fade-in-up">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pb-24">
        
        {/* Breadcrumb / Back */}
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#A8A29E] hover:text-[#D9381E] transition-colors mb-8"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          {t.back}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Left: Main Image Only */}
          <div className="flex flex-col gap-4">
            <div className="w-full aspect-[4/5] bg-[#EBE7DE] overflow-hidden relative">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover animate-fade-in-up"
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col justify-center max-w-xl">
             <span className="text-sm font-medium text-[#D9381E] uppercase tracking-widest mb-2">{product.category}</span>
             <h1 className="text-4xl md:text-5xl font-serif text-[#2C2A26] mb-4">{product.name}</h1>
             <span className="text-2xl font-light text-[#2C2A26] mb-8">${product.price}</span>
             
             <p className="text-[#5D5A53] leading-relaxed font-light text-lg mb-8 border-b border-[#EBE7DE] pb-8">
               {product.longDescription || product.description}
             </p>

             <div className="flex flex-col gap-4">
               <button 
                 onClick={() => onAddToCart(product)}
                 className="w-full py-5 bg-[#2C2A26] text-[#FDFBF7] uppercase tracking-widest text-sm font-medium hover:bg-[#D9381E] transition-colors"
               >
                 {t.addToCart} — ${product.price}
               </button>
               
               {product.features && product.features.length > 0 && (
                   <div className="mt-8">
                       <span className="text-xs uppercase tracking-widest text-[#A8A29E] mb-4 block">{t.features}</span>
                       <ul className="space-y-2 text-sm text-[#5D5A53]">
                         {product.features.map((feature, idx) => (
                           <li key={idx} className="flex items-center gap-3">
                             <span className="w-1.5 h-1.5 bg-[#D9381E] rounded-full"></span>
                             {feature}
                           </li>
                         ))}
                       </ul>
                   </div>
               )}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;