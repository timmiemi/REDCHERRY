/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  t: any;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products, onProductClick, t }) => {
  // Categories come from translation now
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const filteredProducts = useMemo(() => {
    const categoryName = t.categories[activeCategoryIndex];
    // "All" or "全部" is index 0
    if (activeCategoryIndex === 0) return products;
    return products.filter(p => p.category === categoryName);
  }, [activeCategoryIndex, products, t.categories]);

  return (
    <section id="products" className="py-32 px-6 md:px-12 bg-[#FDFBF7]">
      <div className="max-w-[1800px] mx-auto">
        
        {/* Header Area */}
        <div className="flex flex-col items-center text-center mb-24 space-y-8">
          <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26]">{t.title}</h2>
          <p className="text-[#5D5A53] font-light max-w-md">{t.subtitle}</p>
          
          {/* Minimal Filter */}
          <div className="flex flex-wrap justify-center gap-8 pt-4 border-t border-[#D9381E]/20 w-full max-w-2xl">
            {t.categories.map((cat: string, idx: number) => (
              <button
                key={cat}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`text-sm uppercase tracking-widest pb-1 border-b-2 transition-all duration-300 ${
                  activeCategoryIndex === idx 
                    ? 'border-[#D9381E] text-[#D9381E]' 
                    : 'border-transparent text-[#A8A29E] hover:text-[#2C2A26]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Large Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onClick={onProductClick} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;