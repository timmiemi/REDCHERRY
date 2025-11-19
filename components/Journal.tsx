/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { JournalArticle } from '../types';

interface JournalProps {
  articles: JournalArticle[];
  onArticleClick: (article: JournalArticle) => void;
  t: any;
}

const Journal: React.FC<JournalProps> = ({ articles, onArticleClick, t }) => {
  return (
    <section id="journal" className="bg-[#FDFBF7] py-32 px-6 md:px-12">
      <div className="max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 pb-8 border-b border-[#D9381E]/20">
            <div>
                <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#D9381E] mb-4">{t.eyebrow}</span>
                <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26]">{t.title}</h2>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {articles.map((article) => (
                <div key={article.id} className="group cursor-pointer flex flex-col text-left" onClick={() => onArticleClick(article)}>
                    <div className="w-full aspect-[4/3] overflow-hidden mb-8 bg-[#EBE7DE] relative">
                        <img 
                            src={article.image} 
                            alt={article.title} 
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#D9381E] transition-all duration-500 group-hover:w-full"></div>
                    </div>
                    <div className="flex flex-col flex-1 text-left">
                        <span className="text-xs font-medium uppercase tracking-widest text-[#A8A29E] mb-3">{article.date}</span>
                        <h3 className="text-2xl font-serif text-[#2C2A26] mb-4 leading-tight group-hover:text-[#D9381E] transition-colors">{article.title}</h3>
                        <p className="text-[#5D5A53] font-light leading-relaxed line-clamp-3">{article.excerpt}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Journal;