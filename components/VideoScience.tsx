
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { getVideos, VideoEpisode } from '../constants';

interface VideoScienceProps {
    lang: Language;
    t: any;
}

const VideoScience: React.FC<VideoScienceProps> = ({ lang, t }) => {
  const videos = getVideos(lang);
  // Initialize with the first video so the player is visible immediately
  const [activeVideo, setActiveVideo] = useState<VideoEpisode | null>(videos[0] || null);

  // Ensure active video updates if language changes (re-find by BVID or default to first)
  useEffect(() => {
      if (activeVideo) {
          const updatedVideo = videos.find(v => v.bvid === activeVideo.bvid);
          if (updatedVideo) {
              setActiveVideo(updatedVideo);
              return;
          }
      }
      setActiveVideo(videos[0] || null);
  }, [lang]);

  return (
    <section className="min-h-screen bg-[#2C2A26] pt-32 px-6 pb-24 text-[#FDFBF7]">
      <div className="max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 pb-8 border-b border-[#433E38]">
           <div>
             <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D9381E] mb-4 block">{t.eyebrow}</span>
             <h1 className="text-4xl md:text-6xl font-serif mb-4">{t.title}</h1>
             <p className="text-[#A8A29E] max-w-xl font-light">
               {t.desc}
             </p>
           </div>
           <div className="mt-8 md:mt-0 flex gap-4">
               <a 
                 href="https://space.bilibili.com/1048660876" 
                 target="_blank" 
                 rel="noreferrer"
                 className="px-6 py-3 border border-[#A8A29E] text-[#A8A29E] hover:border-[#D9381E] hover:text-[#D9381E] transition-colors text-sm uppercase tracking-widest"
               >
                 Bilibili Homepage
               </a>
           </div>
        </div>

        {/* Featured Player */}
        {activeVideo && (
             <div className="mb-16 animate-fade-in-up">
                <div className="w-full aspect-video bg-black relative border border-[#433E38] shadow-2xl">
                    <iframe 
                        src={`//player.bilibili.com/player.html?bvid=${activeVideo.bvid}&page=1&high_quality=1`} 
                        scrolling="no" 
                        frameBorder="0" 
                        className="absolute inset-0 w-full h-full"
                        allowFullScreen
                        title="Bilibili Player"
                    ></iframe>
                </div>
                <div className="mt-6">
                    <h3 className="text-2xl font-serif text-[#FDFBF7] mb-2">{activeVideo.title}</h3>
                    <p className="text-[#A8A29E] font-light">{activeVideo.desc}</p>
                </div>
             </div>
        )}

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {videos.map((video) => (
                <div 
                    key={video.id} 
                    onClick={() => {
                        setActiveVideo(video);
                        window.scrollTo({ top: 100, behavior: 'smooth' });
                    }}
                    className={`group cursor-pointer ${activeVideo?.id === video.id ? 'opacity-50 pointer-events-none' : ''}`}
                >
                    <div className="relative w-full aspect-video overflow-hidden bg-[#1a1918] mb-4 border border-transparent group-hover:border-[#D9381E] transition-colors">
                        <img 
                            src={video.cover} 
                            alt={video.title} 
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                        />
                        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded">
                            {video.duration}
                        </div>
                        {activeVideo?.id !== video.id && (
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="w-12 h-12 bg-[#D9381E]/90 rounded-full flex items-center justify-center pl-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white">
                                    <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            </div>
                        )}
                    </div>
                    <h4 className={`text-lg font-serif transition-colors line-clamp-2 mb-2 ${activeVideo?.id === video.id ? 'text-[#D9381E]' : 'text-[#FDFBF7] group-hover:text-[#D9381E]'}`}>
                        {video.title}
                    </h4>
                    <p className="text-xs text-[#A8A29E] line-clamp-2">{video.desc}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default VideoScience;
